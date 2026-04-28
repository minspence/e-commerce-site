import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripe } from "@/stripe/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return NextResponse.json(
      { error: "Missing stripe-signature header or webhook secret" },
      { status: 400 }
    );
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid signature";
    return NextResponse.json({ error: `Webhook error: ${message}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const admin = createAdminClient();

    // Retrieve the full session with line items
    const fullSession = await stripe.checkout.sessions.retrieve(session.id, {
      expand: ["line_items"],
    });

    const paymentIntentId =
      typeof fullSession.payment_intent === "string"
        ? fullSession.payment_intent
        : fullSession.payment_intent?.id ?? null;

    // Retrieve the charge ID from the payment intent
    let chargeId: string | null = null;
    if (paymentIntentId) {
      const pi = await stripe.paymentIntents.retrieve(paymentIntentId);
      chargeId =
        typeof pi.latest_charge === "string"
          ? pi.latest_charge
          : pi.latest_charge?.id ?? null;
    }

    const { data: order } = await admin
      .from("orders")
      .insert({
        user_id: fullSession.client_reference_id ?? null,
        guest_email: fullSession.customer_details?.email ?? null,
        stripe_session_id: fullSession.id,
        stripe_payment_intent_id: paymentIntentId,
        stripe_charge_id: chargeId,
        amount_total: fullSession.amount_total
          ? fullSession.amount_total / 100
          : null,
        currency: fullSession.currency,
        status: "completed",
      })
      .select("id")
      .single();

    // Snapshot line items into order_items
    if (order && fullSession.line_items?.data?.length) {
      await admin.from("order_items").insert(
        fullSession.line_items.data.map((item) => ({
          order_id: order.id,
          product_id:
            typeof item.price?.product === "string"
              ? item.price.product
              : (item.price?.product?.id ?? ""),
          product_name: item.description ?? "",
          variant_label: null,
          quantity: item.quantity ?? 1,
          unit_price: item.price?.unit_amount
            ? item.price.unit_amount / 100
            : 0,
        }))
      );
    }

    // Clear the cart for the authenticated user
    if (fullSession.client_reference_id) {
      await admin
        .from("cart_items")
        .delete()
        .eq("user_id", fullSession.client_reference_id);
    }
  }

  return NextResponse.json({ received: true });
}
