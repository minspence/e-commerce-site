"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { updateProfile, changePassword, deleteAccount } from "./actions";
import type { Profile } from "@/lib/database.types";

export default function SettingsPage() {
  const router = useRouter();
  const supabase = createClient();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const [profileMsg, setProfileMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [passwordMsg, setPasswordMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [profileSaving, setProfileSaving] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/auth/login?next=/account/settings"); return; }

      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();
      setProfile(data);
      setLoading(false);
    }
    load();
  }, [supabase, router]);

  async function handleProfile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setProfileSaving(true);
    setProfileMsg(null);
    const result = await updateProfile(new FormData(e.currentTarget));
    setProfileMsg(
      "error" in result
        ? { type: "error", text: result.error }
        : { type: "success", text: "Profile updated." }
    );
    setProfileSaving(false);
  }

  async function handlePassword(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPasswordSaving(true);
    setPasswordMsg(null);
    const result = await changePassword(new FormData(e.currentTarget));
    setPasswordMsg(
      "error" in result
        ? { type: "error", text: result.error }
        : { type: "success", text: "Password changed." }
    );
    setPasswordSaving(false);
    if (!("error" in result)) (e.target as HTMLFormElement).reset();
  }

  if (loading) {
    return (
      <main className="max-w-lg mx-auto px-6 py-16">
        <p className="text-stone-400 text-sm">Loading…</p>
      </main>
    );
  }

  return (
    <main className="max-w-lg mx-auto px-6 py-16 space-y-12">
      <h1 className="text-2xl font-semibold text-stone-700">Account Settings</h1>

      {/* Profile */}
      <section className="space-y-4">
        <h2 className="text-base font-medium text-stone-600 border-b border-stone-100 pb-2">
          Profile
        </h2>
        <form onSubmit={handleProfile} className="space-y-4">
          <div>
            <label htmlFor="full_name" className="block text-sm text-stone-600 mb-1">
              Full name
            </label>
            <input
              id="full_name"
              name="full_name"
              type="text"
              defaultValue={profile?.full_name ?? ""}
              required
              className="w-full border border-stone-300 rounded-lg px-3 py-2 text-stone-700 focus:outline-none focus:border-stone-500 transition-colors"
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm text-stone-600 mb-1">
              Phone <span className="text-stone-400">(optional)</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              defaultValue={profile?.phone ?? ""}
              className="w-full border border-stone-300 rounded-lg px-3 py-2 text-stone-700 focus:outline-none focus:border-stone-500 transition-colors"
            />
          </div>
          {profileMsg && (
            <p
              className={`text-sm px-3 py-2 rounded-lg border ${
                profileMsg.type === "success"
                  ? "text-green-700 bg-green-50 border-green-200"
                  : "text-red-500 bg-red-50 border-red-200"
              }`}
            >
              {profileMsg.text}
            </p>
          )}
          <button
            type="submit"
            disabled={profileSaving}
            className="bg-stone-700 text-white rounded-lg px-5 py-2 text-sm font-medium hover:bg-stone-800 disabled:opacity-50 transition-colors"
          >
            {profileSaving ? "Saving…" : "Save changes"}
          </button>
        </form>
      </section>

      {/* Password */}
      <section className="space-y-4">
        <h2 className="text-base font-medium text-stone-600 border-b border-stone-100 pb-2">
          Change Password
        </h2>
        <form onSubmit={handlePassword} className="space-y-4">
          <div>
            <label htmlFor="password" className="block text-sm text-stone-600 mb-1">
              New password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              className="w-full border border-stone-300 rounded-lg px-3 py-2 text-stone-700 focus:outline-none focus:border-stone-500 transition-colors"
            />
          </div>
          <div>
            <label htmlFor="confirm_password" className="block text-sm text-stone-600 mb-1">
              Confirm new password
            </label>
            <input
              id="confirm_password"
              name="confirm_password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              className="w-full border border-stone-300 rounded-lg px-3 py-2 text-stone-700 focus:outline-none focus:border-stone-500 transition-colors"
            />
          </div>
          {passwordMsg && (
            <p
              className={`text-sm px-3 py-2 rounded-lg border ${
                passwordMsg.type === "success"
                  ? "text-green-700 bg-green-50 border-green-200"
                  : "text-red-500 bg-red-50 border-red-200"
              }`}
            >
              {passwordMsg.text}
            </p>
          )}
          <button
            type="submit"
            disabled={passwordSaving}
            className="bg-stone-700 text-white rounded-lg px-5 py-2 text-sm font-medium hover:bg-stone-800 disabled:opacity-50 transition-colors"
          >
            {passwordSaving ? "Saving…" : "Update password"}
          </button>
        </form>
      </section>

      {/* Danger zone */}
      <section className="space-y-4">
        <h2 className="text-base font-medium text-red-500 border-b border-red-100 pb-2">
          Danger Zone
        </h2>
        {!deleteConfirm ? (
          <button
            onClick={() => setDeleteConfirm(true)}
            className="border-2 border-red-300 text-red-500 rounded-lg px-5 py-2 text-sm font-medium hover:border-red-500 hover:bg-red-50 transition-colors"
          >
            Delete account
          </button>
        ) : (
          <div className="border border-red-200 rounded-xl p-4 space-y-3 bg-red-50">
            <p className="text-sm text-red-700 font-medium">
              This will permanently delete your account and all your data. This
              cannot be undone.
            </p>
            <div className="flex gap-3">
              <form action={deleteAccount}>
                <button
                  type="submit"
                  className="bg-red-600 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-red-700 transition-colors"
                >
                  Yes, delete my account
                </button>
              </form>
              <button
                onClick={() => setDeleteConfirm(false)}
                className="text-sm text-stone-500 hover:text-stone-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
