import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { cookies } from "next/headers";
import { removeFromCart } from "@/lib/actions/cart";
import type { CartItem } from "@/lib/database.types";

async function getCartItems(): Promise<CartItem[]> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const { data } = await supabase
      .from("cart_items")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: true });
    return data ?? [];
  }

  const cookieStore = await cookies();
  const guestId = cookieStore.get("guest_cart_id")?.value;

  if (guestId) {
    const admin = createAdminClient();
    const { data } = await admin
      .from("cart_items")
      .select("*")
      .eq("guest_id", guestId)
      .order("created_at", { ascending: true });
    return data ?? [];
  }

  return [];
}

export default async function CartPage() {
  const items = await getCartItems();
  const subtotal = items.reduce(
    (sum, item) => sum + item.unit_price * item.quantity,
    0
  );

  return (
    <main className="max-w-2xl mx-auto px-6 py-16">
      <Link
        href="/products"
        className="text-sm text-stone-400 underline hover:text-stone-600 mb-8 inline-block"
      >
        Continue shopping
      </Link>
      <h1 className="text-3xl font-semibold text-stone-700 mb-10">Your Cart</h1>

      {items.length === 0 ? (
        <div className="text-center py-20 space-y-4 border border-stone-200 rounded-2xl">
          <p className="text-stone-400">Your cart is empty.</p>
          <Link
            href="/products"
            className="inline-block border-2 border-stone-300 rounded-3xl text-stone-600 py-2 px-6 text-sm hover:border-stone-500 hover:text-stone-800 transition-colors"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          <ul className="divide-y divide-stone-100">
            {items.map((item) => {
              const removeAction = removeFromCart.bind(null, item.id);
              return (
                <li
                  key={item.id}
                  className="flex gap-4 py-5 items-start"
                >
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.product_slug}`}
                      className="text-base font-medium text-stone-700 hover:text-stone-900"
                    >
                      {item.product_name}
                    </Link>
                    {item.variant_label && (
                      <p className="text-sm text-stone-400">{item.variant_label}</p>
                    )}
                    <p className="text-sm text-stone-500 mt-1">
                      {item.quantity} × ${item.unit_price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="text-base font-semibold text-stone-800">
                      ${(item.unit_price * item.quantity).toFixed(2)}
                    </span>
                    <form action={removeAction}>
                      <button
                        type="submit"
                        className="text-xs text-stone-400 hover:text-red-500 underline transition-colors"
                      >
                        Remove
                      </button>
                    </form>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="border-t border-stone-200 pt-6 space-y-4">
            <div className="flex justify-between text-base text-stone-600">
              <span>Subtotal</span>
              <span className="font-semibold text-stone-800 text-lg">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <p className="text-xs text-stone-400">
              Shipping and taxes calculated at checkout.
            </p>
            <button
              disabled
              className="w-full bg-stone-700 text-white rounded-lg py-3 text-sm font-medium opacity-50 cursor-not-allowed"
              title="Stripe checkout coming soon"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
