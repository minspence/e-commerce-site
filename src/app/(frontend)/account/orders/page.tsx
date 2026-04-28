import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function OrdersPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login?next=/account/orders");

  const { data: orders } = await supabase
    .from("orders")
    .select("*, order_items(*)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <main className="max-w-2xl mx-auto px-6 py-16">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold text-stone-700">Order History</h1>
        <Link
          href="/account/settings"
          className="text-sm text-stone-400 underline hover:text-stone-600"
        >
          Account settings
        </Link>
      </div>

      {!orders?.length ? (
        <div className="text-center py-20 border border-stone-200 rounded-2xl space-y-4">
          <p className="text-stone-400">No orders yet.</p>
          <Link
            href="/products"
            className="inline-block border-2 border-stone-300 rounded-3xl text-stone-600 py-2 px-6 text-sm hover:border-stone-500 hover:text-stone-800 transition-colors"
          >
            Shop now
          </Link>
        </div>
      ) : (
        <ul className="space-y-4">
          {orders.map((order) => (
            <li
              key={order.id}
              className="border border-stone-200 rounded-2xl p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-0.5">
                  <p className="text-xs text-stone-400">
                    {new Date(order.created_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                  <p className="text-sm font-medium text-stone-700 capitalize">
                    {order.status}
                  </p>
                </div>
                <span className="text-base font-semibold text-stone-800">
                  ${order.amount_total?.toFixed(2) ?? "—"}
                </span>
              </div>

              {order.order_items?.length > 0 && (
                <ul className="divide-y divide-stone-100 text-sm text-stone-600">
                  {order.order_items.map(
                    (item: {
                      id: string;
                      product_name: string;
                      variant_label: string | null;
                      quantity: number;
                      unit_price: number;
                    }) => (
                      <li key={item.id} className="flex justify-between py-1.5">
                        <span>
                          {item.product_name}
                          {item.variant_label && (
                            <span className="text-stone-400">
                              {" "}
                              · {item.variant_label}
                            </span>
                          )}
                          <span className="text-stone-400"> × {item.quantity}</span>
                        </span>
                        <span>${(item.unit_price * item.quantity).toFixed(2)}</span>
                      </li>
                    )
                  )}
                </ul>
              )}

              {order.stripe_payment_intent_id && (
                <p className="text-xs text-stone-400 font-mono truncate">
                  Ref: {order.stripe_payment_intent_id}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
