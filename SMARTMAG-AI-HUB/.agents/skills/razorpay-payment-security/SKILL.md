---
name: razorpay-payment-security
description: Production-grade security guidelines for Razorpay payments, HMAC-SHA256 signature verification, and webhook idempotency.
---

# Razorpay Payment Security Skill

## Purpose
Ensures zero fraud, zero frontend-only credit grants, and strict payment reconciliation for INR subscriptions and top-ups.

## Mandatory Implementation Protocol
1. **Server-Side Order Creation**: All Razorpay orders must be created via authenticated POST requests with validated amounts in paise (INR).
2. **HMAC-SHA256 Verification**:
   ```ts
   const expectedSignature = crypto
     .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
     .update(`${razorpay_order_id}|${razorpay_payment_id}`)
     .digest("hex");
   if (expectedSignature !== razorpay_signature) throw new Error("Invalid signature");
   ```
3. **Idempotent Webhooks**: Track `razorpay_payment_id` in `PaymentTransaction`. Prevent duplicate credit grants if webhooks retry.
4. **Never trust frontend amounts**: Re-verify the captured amount against the DB `PaymentOrder`.
