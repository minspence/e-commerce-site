"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function signup(
  formData: FormData
): Promise<{ error: string } | { success: true } | void> {
  const supabase = await createClient();
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const fullName = formData.get("full_name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const phone = (formData.get("phone") as string) || undefined;

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName, phone },
      emailRedirectTo: `${siteUrl}/auth/confirm`,
    },
  });

  if (error) return { error: error.message };

  // If email confirmation is disabled in Supabase, the user is signed in immediately.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    revalidatePath("/", "layout");
    redirect("/");
  }

  // Email confirmation required — return success so the page can show a message.
  return { success: true };
}
