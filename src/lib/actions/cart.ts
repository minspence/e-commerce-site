"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

type AddToCartInput = {
  productId: string;
  productType: string;
  productName: string;
  productSlug: string;
  variantLabel: string | null;
  unitPrice: number;
  quantity?: number;
};

export async function addToCart(input: AddToCartInput) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const cookieStore = await cookies();

  const qty = input.quantity ?? 1;
  const base = {
    product_id: input.productId,
    product_type: input.productType,
    product_name: input.productName,
    product_slug: input.productSlug,
    variant_label: input.variantLabel,
    unit_price: input.unitPrice,
    quantity: qty,
  };

  if (user) {
    let existingQuery = supabase
      .from("cart_items")
      .select("id, quantity")
      .eq("user_id", user.id)
      .eq("product_id", input.productId);

    existingQuery = input.variantLabel
      ? existingQuery.eq("variant_label", input.variantLabel)
      : existingQuery.is("variant_label", null);

    const { data: existing } = await existingQuery.maybeSingle();

    if (existing) {
      await supabase
        .from("cart_items")
        .update({ quantity: existing.quantity + qty })
        .eq("id", existing.id);
    } else {
      await supabase.from("cart_items").insert({ ...base, user_id: user.id });
    }
  } else {
    let guestId = cookieStore.get("guest_cart_id")?.value;
    if (!guestId) {
      guestId = crypto.randomUUID();
      cookieStore.set("guest_cart_id", guestId, {
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 30,
      });
    }

    const admin = createAdminClient();

    let existingQuery = admin
      .from("cart_items")
      .select("id, quantity")
      .eq("guest_id", guestId)
      .eq("product_id", input.productId);

    existingQuery = input.variantLabel
      ? existingQuery.eq("variant_label", input.variantLabel)
      : existingQuery.is("variant_label", null);

    const { data: existing } = await existingQuery.maybeSingle();

    if (existing) {
      await admin
        .from("cart_items")
        .update({ quantity: existing.quantity + qty })
        .eq("id", existing.id);
    } else {
      await admin.from("cart_items").insert({ ...base, guest_id: guestId });
    }
  }

  revalidatePath("/", "layout");
}

export async function removeFromCart(itemId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    await supabase
      .from("cart_items")
      .delete()
      .eq("id", itemId)
      .eq("user_id", user.id);
  } else {
    const cookieStore = await cookies();
    const guestId = cookieStore.get("guest_cart_id")?.value;
    if (guestId) {
      const admin = createAdminClient();
      await admin
        .from("cart_items")
        .delete()
        .eq("id", itemId)
        .eq("guest_id", guestId);
    }
  }

  revalidatePath("/", "layout");
}

export async function updateCartQuantity(itemId: string, quantity: number) {
  if (quantity < 1) return removeFromCart(itemId);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    await supabase
      .from("cart_items")
      .update({ quantity })
      .eq("id", itemId)
      .eq("user_id", user.id);
  } else {
    const cookieStore = await cookies();
    const guestId = cookieStore.get("guest_cart_id")?.value;
    if (guestId) {
      const admin = createAdminClient();
      await admin
        .from("cart_items")
        .update({ quantity })
        .eq("id", itemId)
        .eq("guest_id", guestId);
    }
  }

  revalidatePath("/", "layout");
}
