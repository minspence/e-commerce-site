"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { X, ShoppingCart as CartIcon } from "lucide-react";
import { removeFromCart } from "@/lib/actions/cart";
import type { CartItem } from "@/lib/database.types";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function ShoppingCart({ isOpen, onClose }: Props) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isPending, startTransition] = useTransition();

  const fetchCart = async () => {
    setLoading(true);
    const res = await fetch("/api/cart");
    const data: CartItem[] = await res.json();
    setItems(data);
    setLoading(false);
  };

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    fetch("/api/cart")
      .then((r) => r.json())
      .then((data: CartItem[]) => { if (!cancelled) { setItems(data); setLoading(false); } });
    return () => { cancelled = true; };
  }, [isOpen]);

  function handleRemove(itemId: string) {
    startTransition(async () => {
      await removeFromCart(itemId);
      await fetchCart();
    });
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.unit_price * item.quantity,
    0
  );

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/20 z-40"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="fixed right-0 top-0 h-full w-full max-w-sm bg-white z-50 shadow-xl flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100">
          <h2 className="text-base font-semibold text-stone-700 flex items-center gap-2">
            <CartIcon size={18} />
            Cart
          </h2>
          <button
            onClick={onClose}
            aria-label="Close cart"
            className="text-stone-400 hover:text-stone-700 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {loading ? (
            <p className="text-sm text-stone-400 text-center py-10">Loading…</p>
          ) : items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <p className="text-stone-400 text-sm">Your cart is empty.</p>
              <Link
                href="/products"
                onClick={onClose}
                className="text-sm text-stone-600 underline hover:text-stone-800"
              >
                Browse products
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-3 items-start border-b border-stone-100 pb-4 last:border-0"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-stone-700 truncate">
                      {item.product_name}
                    </p>
                    {item.variant_label && (
                      <p className="text-xs text-stone-400">{item.variant_label}</p>
                    )}
                    <p className="text-xs text-stone-500 mt-0.5">
                      {item.quantity} × ${item.unit_price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-sm font-medium text-stone-700">
                      ${(item.unit_price * item.quantity).toFixed(2)}
                    </span>
                    <button
                      onClick={() => handleRemove(item.id)}
                      disabled={isPending}
                      aria-label={`Remove ${item.product_name}`}
                      className="text-stone-300 hover:text-red-400 disabled:opacity-50 transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-stone-100 px-5 py-4 space-y-3">
            <div className="flex justify-between text-sm text-stone-600">
              <span>Subtotal</span>
              <span className="font-semibold text-stone-800">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <Link
              href="/cart"
              onClick={onClose}
              className="block text-center text-sm text-stone-600 underline hover:text-stone-800 py-1"
            >
              View full cart
            </Link>
            <button
              disabled
              className="w-full bg-stone-700 text-white rounded-lg py-2.5 text-sm font-medium opacity-50 cursor-not-allowed"
              title="Stripe checkout coming soon"
            >
              Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
