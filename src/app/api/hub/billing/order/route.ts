import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import Razorpay from "razorpay";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const sessionUser = await getCurrentUser();
    const body = await req.json().catch(() => ({}));
    const { itemType, itemId, amountInr, packCredits, guestEmail } = body;

    if (!amountInr || amountInr <= 0) {
      return NextResponse.json({ error: "Invalid purchase amount", success: false }, { status: 400 });
    }

    // Determine target user (session or create/find guest account)
    let targetUserId: string;
    let targetEmail: string;

    if (sessionUser) {
      targetUserId = sessionUser.id;
      targetEmail = sessionUser.email;
    } else {
      const email = guestEmail?.trim().toLowerCase() || `guest_${Date.now()}@smartmag-hub.user`;
      let user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        user = await prisma.user.create({
          data: {
            email,
            name: email.split("@")[0],
            passwordHash: "oauth_or_guest_session_hash",
            isVip: true,
            vipTier: "SUBSCRIBER",
          },
        });
      }
      targetUserId = user.id;
      targetEmail = user.email;
    }

    const keyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_live_TsyPwRJG2SfIKs";
    const keySecret = process.env.RAZORPAY_KEY_SECRET || "17GRpxDPg31ZHVyCg6psMoLW";

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const amountPaise = Math.round(Number(amountInr) * 100);

    // Create server-side order with Razorpay
    const order = await razorpay.orders.create({
      amount: amountPaise,
      currency: "INR",
      receipt: `hub_${Date.now()}_${targetUserId.slice(-6)}`,
      notes: {
        userId: targetUserId,
        userEmail: targetEmail,
        itemType: itemType || "CREDIT_PACK",
        itemId: itemId || "standard",
        packCredits: String(packCredits || 0),
      },
    });

    // Save order in database ledger
    await prisma.paymentOrder.create({
      data: {
        userId: targetUserId,
        razorpayOrderId: order.id,
        amountPaise,
        currency: "INR",
        status: "CREATED",
        itemType: itemType || "CREDIT_PACK",
        itemId: itemId || "standard",
        metadata: JSON.stringify({ packCredits, amountInr, targetEmail }),
      },
    });

    return NextResponse.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId,
      userEmail: targetEmail,
    });
  } catch (error: any) {
    console.error("[HUB BILLING ORDER] Error:", error);
    return NextResponse.json({ error: error.message || "Failed to create payment order", success: false }, { status: 500 });
  }
}
