import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { cookies } from "next/headers";

export async function GET() {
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
    return NextResponse.json(data ?? []);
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
    return NextResponse.json(data ?? []);
  }

  return NextResponse.json([]);
}
