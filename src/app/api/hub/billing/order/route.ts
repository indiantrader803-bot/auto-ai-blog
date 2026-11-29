import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import Razorpay from "razorpay";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Please log in to purchase credits or subscriptions.", success: false }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const { itemType, itemId, amountInr, packCredits } = body;

    if (!amountInr || amountInr <= 0) {
      return NextResponse.json({ error: "Invalid purchase amount", success: false }, { status: 400 });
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
      receipt: `hub_${Date.now()}_${user.id.slice(-6)}`,
      notes: {
        userId: user.id,
        userEmail: user.email,
        itemType: itemType || "CREDIT_PACK",
        itemId: itemId || "standard",
        packCredits: String(packCredits || 0),
      },
    });

    // Save order in database ledger
    await prisma.paymentOrder.create({
      data: {
        userId: user.id,
        razorpayOrderId: order.id,
        amountPaise,
        currency: "INR",
        status: "CREATED",
        itemType: itemType || "CREDIT_PACK",
        itemId: itemId || "standard",
        metadata: JSON.stringify({ packCredits, amountInr }),
      },
    });

    return NextResponse.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId,
    });
  } catch (error: any) {
    console.error("[HUB BILLING ORDER] Error:", error);
    return NextResponse.json({ error: error.message || "Failed to create payment order", success: false }, { status: 500 });
  }
}
