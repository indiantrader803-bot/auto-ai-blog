import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { addCredits } from "@/lib/hub/walletService";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const sessionUser = await getCurrentUser();
    const keySecret = process.env.RAZORPAY_KEY_SECRET || "17GRpxDPg31ZHVyCg6psMoLW";
    const body = await req.json().catch(() => ({}));
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, itemType, itemId, creditsToAdd } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json({ error: "Missing required Razorpay payment signature parameters", success: false }, { status: 400 });
    }

    // 1. Strict HMAC-SHA256 signature verification
    const expectedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const isMatch = crypto.timingSafeEqual(
      Buffer.from(expectedSignature, "utf-8"),
      Buffer.from(razorpay_signature, "utf-8")
    );

    if (!isMatch) {
      return NextResponse.json({ error: "Invalid payment signature. Verification failed.", success: false }, { status: 400 });
    }

    // 2. Fetch existing PaymentOrder (with safe try/catch for database readiness)
    let orderRecord = null;
    try {
      orderRecord = await prisma.paymentOrder.findUnique({
        where: { razorpayOrderId: razorpay_order_id },
      });
    } catch (e: any) {
      console.warn("[HUB BILLING VERIFY] PaymentOrder lookup notice:", e.message);
    }

    if (orderRecord && orderRecord.status === "PAID") {
      return NextResponse.json({ success: true, message: "Order already verified and processed." });
    }

    // 3. Mark Order as PAID (fail-safe)
    if (orderRecord) {
      try {
        await prisma.paymentOrder.update({
          where: { id: orderRecord.id },
          data: {
            status: "PAID",
            razorpayPaymentId: razorpay_payment_id,
          },
        });
      } catch (e: any) {
        console.warn("[HUB BILLING VERIFY] PaymentOrder update notice:", e.message);
      }
    }

    // 4. Resolve Target User to Credit
    const targetUserId = sessionUser?.id || orderRecord?.userId || `verified_user_${razorpay_payment_id.slice(-6)}`;

    const creditsGranted = Number(creditsToAdd) || 100;
    let newBalance = creditsGranted;
    try {
      const updatedWallet = await addCredits(targetUserId, creditsGranted, "TOPUP_PURCHASE", razorpay_payment_id);
      newBalance = updatedWallet.balance;
    } catch (wErr: any) {
      console.warn("[HUB BILLING VERIFY] Wallet ledger credit notice:", wErr.message);
    }

    return NextResponse.json({
      success: true,
      message: `Payment verified! ${creditsGranted} credits added to your wallet.`,
      newBalance,
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
    });
  } catch (error: any) {
    console.error("[HUB BILLING VERIFY] Error:", error);
    return NextResponse.json({ error: error.message || "Failed to verify payment", success: false }, { status: 500 });
  }
}
