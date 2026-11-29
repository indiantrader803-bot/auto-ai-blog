import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getOrCreateWallet } from "@/lib/hub/walletService";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized", success: false }, { status: 401 });
    }

    const wallet = await getOrCreateWallet(user.id);
    const recentLedger = await prisma.creditLedger.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    const activeSubscription = await prisma.subscription.findFirst({
      where: { userId: user.id, status: "ACTIVE" },
      include: { plan: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      success: true,
      wallet: {
        balance: wallet.balance,
        purchasedTotal: wallet.purchasedTotal,
        consumedTotal: wallet.consumedTotal,
      },
      activeSubscription: activeSubscription ? {
        planName: activeSubscription.plan.name,
        monthlyCredits: activeSubscription.plan.monthlyCredits,
        expiresAt: activeSubscription.expiresAt,
      } : null,
      transactions: recentLedger,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch wallet", success: false }, { status: 500 });
  }
}
