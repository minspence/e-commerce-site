import { NextResponse } from "next/server";
import { headers } from "next/headers";

import { stripe } from "@/stripe/lib/stripe";

export async function POST() {
  try {
    const headersList = await headers();
    const origin = headersList.get("origin");

    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price: "{{PRICE_ID",
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
    });
    if (!session.url) {
      return NextResponse.json({ error: "No checkout URL returned" }, { status: 500 });
    }
    return NextResponse.redirect(session.url, 303);
  } catch (err) {
    const e = err as { message?: string; statusCode?: number };
    return NextResponse.json(
      { error: e.message ?? "Unknown error" },
      { status: e.statusCode ?? 500 },
    );
  }
}
