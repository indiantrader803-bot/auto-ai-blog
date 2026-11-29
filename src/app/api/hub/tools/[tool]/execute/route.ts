import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { HUB_AI_TOOLS } from "@/lib/hub/toolDefinitions";
import { getOrCreateWallet, reserveCredits, refundCredits } from "@/lib/hub/walletService";
import { processAiHubTool } from "@/lib/hub/aiProcessor";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(
  req: NextRequest,
  { params }: { params: { tool: string } }
) {
  try {
    const user = await getCurrentUser();

    const toolSlug = params.tool;
    const tool = HUB_AI_TOOLS[toolSlug];
    if (!tool) {
      return NextResponse.json(
        { error: `Tool "${toolSlug}" does not exist.`, success: false },
        { status: 404 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const { input, options } = body;

    if (!input || typeof input !== "string" || input.trim().length < 3) {
      return NextResponse.json(
        { error: "Please provide valid task input or document text (minimum 3 characters).", success: false },
        { status: 400 }
      );
    }

    // Guest Trial / Unauthenticated Pass:
    // Allow users to test and see real execution outputs immediately without being blocked
    if (!user) {
      const result = await processAiHubTool({
        toolSlug,
        userInput: input,
        options,
      });

      return NextResponse.json({
        success: true,
        toolSlug,
        output: result.output,
        modelUsed: result.modelUsed,
        creditsDeducted: 0,
        isGuestDemo: true,
        guestNotice: "Free Trial Mode: Sign up to save execution history and unlock priority cloud queues.",
      });
    }

    // 1. Verify Wallet & Reserve Credits Atomically
    const wallet = await getOrCreateWallet(user.id);
    if (wallet.balance < tool.creditCost) {
      return NextResponse.json(
        {
          error: `Insufficient credit balance. Required: ${tool.creditCost} credits, Available: ${wallet.balance} credits.`,
          balance: wallet.balance,
          required: tool.creditCost,
          needsTopup: true,
          success: false,
        },
        { status: 402 }
      );
    }

    // 2. Create AI Job Record
    const aiJob = await prisma.aiJob.create({
      data: {
        userId: user.id,
        toolSlug,
        status: "RUNNING",
        creditsReserved: tool.creditCost,
        creditsDeducted: tool.creditCost,
        inputData: JSON.stringify({ input: input.slice(0, 5000), options }),
      },
    });

    // 3. Atomically Deduct/Reserve Credits
    try {
      await reserveCredits(user.id, tool.creditCost, toolSlug, aiJob.id);
    } catch (resErr: any) {
      await prisma.aiJob.update({
        where: { id: aiJob.id },
        data: { status: "FAILED", errorMessage: resErr?.message },
      });
      return NextResponse.json(
        { error: resErr?.message || "Failed to reserve credits.", success: false },
        { status: 402 }
      );
    }

    // 4. Execute Cloud AI Processor
    try {
      const result = await processAiHubTool({
        toolSlug,
        userInput: input,
        options,
      });

      // Update AI Job to SUCCEEDED
      await prisma.aiJob.update({
        where: { id: aiJob.id },
        data: {
          status: "SUCCEEDED",
          outputData: result.output,
          modelUsed: result.modelUsed,
          durationMs: result.durationMs,
        },
      });

      const updatedWallet = await getOrCreateWallet(user.id);

      return NextResponse.json({
        success: true,
        jobId: aiJob.id,
        toolSlug,
        output: result.output,
        modelUsed: result.modelUsed,
        creditsDeducted: tool.creditCost,
        newBalance: updatedWallet.balance,
      });
    } catch (execErr: any) {
      // 5. AUTO-REFUND on Terminal Failure
      await refundCredits(user.id, tool.creditCost, toolSlug, aiJob.id, execErr?.message);
      await prisma.aiJob.update({
        where: { id: aiJob.id },
        data: {
          status: "FAILED",
          errorMessage: execErr?.message || "Execution failed",
        },
      });

      return NextResponse.json(
        {
          error: "AI tool processing failed. Your reserved credits have been fully refunded.",
          details: execErr?.message,
          success: false,
        },
        { status: 500 }
      );
    }
  } catch (error: any) {
    console.error("[AI HUB API] Fatal error:", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error", success: false },
      { status: 500 }
    );
  }
}
