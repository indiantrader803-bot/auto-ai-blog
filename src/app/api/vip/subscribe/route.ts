import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const keySecret = process.env.RAZORPAY_KEY_SECRET || "17GRpxDPg31ZHVyCg6psMoLW";
    const body = await req.json().catch(() => ({}));
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      planDurationDays = 30,
      planName = "VIP Monthly All-Access",
      email,
      amount,
    } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { error: "Missing required Razorpay verification credentials", success: false },
        { status: 400 }
      );
    }

    // 1. Verify Razorpay Signature
    const expectedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const isMatch = crypto.timingSafeEqual(
      Buffer.from(expectedSignature, "utf-8"),
      Buffer.from(razorpay_signature, "utf-8")
    );

    if (!isMatch) {
      return NextResponse.json(
        { error: "Invalid payment signature. Verification failed.", success: false },
        { status: 400 }
      );
    }

    // 2. Resolve User (Logged-in session or by passed email)
    const sessionUser = await getCurrentUser();
    const targetEmail = sessionUser?.email || email;

    let updatedUser = null;
    let expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + Number(planDurationDays));

    if (targetEmail) {
      try {
        // Upgrade existing user or register VIP membership
        updatedUser = await prisma.user.update({
          where: { email: targetEmail.toLowerCase().trim() },
          data: {
            isVip: true,
            vipTier: planName.toUpperCase().replace(/\s+/g, "_"),
          },
        });
      } catch (dbErr) {
        console.warn("[VIP SUBSCRIBE] User update notice:", dbErr);
      }
    }

    // 3. Log Analytics & Transaction
    try {
      await prisma.analyticsEvent.create({
        data: {
          eventType: "VIP_SUBSCRIPTION_PURCHASE",
          slug: targetEmail || "guest_subscriber",
          metadata: JSON.stringify({
            orderId: razorpay_order_id,
            paymentId: razorpay_payment_id,
            planName,
            planDurationDays,
            amount,
            expiresAt: expiresAt.toISOString(),
          }),
        },
      });
    } catch {}

    return NextResponse.json({
      success: true,
      message: `VIP ${planName} activated successfully!`,
      planName,
      expiresAt: expiresAt.toISOString(),
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      isVip: true,
    });
  } catch (error: any) {
    console.error("[VIP SUBSCRIBE] Internal error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process VIP activation", success: false },
      { status: 500 }
    );
  }
}
