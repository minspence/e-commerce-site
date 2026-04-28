"use client";

import { useState, useTransition } from "react";
import { PortableText } from "next-sanity";
import type { PortableTextBlock } from "next-sanity";
import { addToCart } from "@/lib/actions/cart";

type Variant = {
  label: string;
  quantity: number;
  price: number;
};

type Props = {
  productId: string;
  productType: string;
  productSlug: string;
  name: string;
  summary: string | null;
  details: PortableTextBlock[] | null;
  variants: Variant[];
};

export default function ProductDetail({
  productId,
  productType,
  productSlug,
  name,
  summary,
  details,
  variants,
}: Props) {
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(
    variants.length > 0 ? variants[0] : null,
  );
  const [orderQty, setOrderQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleAddToCart() {
    if (!selectedVariant) return;
    startTransition(async () => {
      await addToCart({
        productId,
        productType,
        productName: name,
        productSlug,
        variantLabel: selectedVariant.label,
        unitPrice: selectedVariant.price,
        quantity: orderQty,
      });
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <h3 className="text-3xl font-bold text-stone-600">{name}</h3>

      {selectedVariant && (
        <p className="text-2xl text-stone-700">${selectedVariant.price}</p>
      )}

      {variants.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {variants.map((variant) => (
            <button
              key={variant.label}
              type="button"
              onClick={() => setSelectedVariant(variant)}
              aria-pressed={selectedVariant?.label === variant.label}
              className={`px-4 py-2 rounded-full border-2 text-sm transition-colors ${
                selectedVariant?.label === variant.label
                  ? "border-stone-700 bg-stone-700 text-white"
                  : "border-stone-300 text-stone-600 hover:border-stone-500"
              }`}
            >
              {variant.label}
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={() => setOrderQty((q) => Math.max(1, q - 1))}
          className="w-9 h-9 rounded-full border-2 border-stone-300 text-stone-600 hover:border-stone-500 transition-colors"
        >
          −
        </button>
        <span className="w-6 text-center text-stone-700 font-medium">{orderQty}</span>
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => setOrderQty((q) => q + 1)}
          className="w-9 h-9 rounded-full border-2 border-stone-300 text-stone-600 hover:border-stone-500 transition-colors"
        >
          +
        </button>
      </div>

      <button
        type="button"
        onClick={handleAddToCart}
        disabled={!selectedVariant || isPending}
        className="px-8 py-3 bg-stone-700 text-white rounded-full hover:bg-stone-800 disabled:opacity-40 transition-colors self-start"
      >
        {isPending ? "Adding…" : added ? "Added!" : "Add to Cart"}
      </button>

      {summary && <p className="text-stone-500 leading-relaxed">{summary}</p>}

      {details && details.length > 0 && (
        <div className="text-stone-600 leading-relaxed space-y-3">
          <PortableText value={details} />
        </div>
      )}
    </div>
  );
}
