# Payment setup — Razorpay (Stage 2 — not started)

> Stage 1 never takes payment. The checkout shows payment method choices only.

1. Create a Razorpay account; complete KYC; use **test mode** keys first.
2. Env: `NEXT_PUBLIC_RAZORPAY_KEY_ID` (public), `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` (server only).
3. Flow:
   1. Client submits checkout → Server Action re-validates (`checkoutSchema`) and **recomputes totals server-side** (GST 18%, delivery, coupon).
   2. Server creates a Razorpay order (amount in paise) and a pending Firestore order.
   3. Client opens Razorpay Checkout with the order id.
   4. Server verifies `razorpay_order_id|razorpay_payment_id` HMAC signature, marks the order paid.
   5. Webhook (`payment.captured`, `payment.failed`, `refund.processed`) verified with the webhook secret; handlers are idempotent.
4. Refunds/returns: admin action calls the Razorpay refunds API; status reflected in `orders` and `returnRequests`.
5. Add Razorpay domains to the Content-Security-Policy.
