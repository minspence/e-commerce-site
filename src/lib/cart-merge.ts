import { cookies } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";

export async function mergeGuestCart(userId: string) {
  try {
    const cookieStore = await cookies();
    const guestId = cookieStore.get("guest_cart_id")?.value;
    if (!guestId) return;

    const admin = createAdminClient();

    const { data: guestItems } = await admin
      .from("cart_items")
      .select("*")
      .eq("guest_id", guestId);

    if (!guestItems?.length) {
      cookieStore.delete("guest_cart_id");
      return;
    }

    for (const item of guestItems) {
      let query = admin
        .from("cart_items")
        .select("id, quantity")
        .eq("user_id", userId)
        .eq("product_id", item.product_id);

      query = item.variant_label
        ? query.eq("variant_label", item.variant_label)
        : query.is("variant_label", null);

      const { data: existing } = await query.maybeSingle();

      if (existing) {
        await admin
          .from("cart_items")
          .update({ quantity: existing.quantity + item.quantity })
          .eq("id", existing.id);
        await admin.from("cart_items").delete().eq("id", item.id);
      } else {
        await admin
          .from("cart_items")
          .update({ user_id: userId, guest_id: null })
          .eq("id", item.id);
      }
    }

    cookieStore.delete("guest_cart_id");
  } catch {
    // Non-fatal — do not break auth flow if cart merge fails.
  }
}
