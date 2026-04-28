"use client";

import { useState } from "react";
import Link from "next/link";
import { signup } from "./actions";

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = e.currentTarget;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;
    const confirm = (form.elements.namedItem("confirm_password") as HTMLInputElement).value;

    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    const result = await signup(new FormData(form));

    if (result && "error" in result) {
      setError(result.error);
      setLoading(false);
    } else if (result && "success" in result) {
      setSuccess(true);
    }
  }

  if (success) {
    return (
      <main className="max-w-md mx-auto px-6 py-20">
        <div className="border border-stone-200 rounded-2xl p-8 text-center space-y-3">
          <h1 className="text-xl font-semibold text-stone-700">Check your email</h1>
          <p className="text-sm text-stone-500">
            We sent a confirmation link to your email address. Click it to
            activate your account.
          </p>
          <Link
            href="/auth/login"
            className="inline-block text-sm text-stone-600 underline hover:text-stone-800"
          >
            Back to sign in
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-md mx-auto px-6 py-20">
      <h1 className="text-2xl font-semibold text-stone-700 mb-2">
        Create an account
      </h1>
      <p className="text-sm text-stone-400 mb-8">
        Already have one?{" "}
        <Link
          href="/auth/login"
          className="text-stone-600 underline hover:text-stone-800"
        >
          Sign in
        </Link>
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="full_name"
            className="block text-sm text-stone-600 mb-1"
          >
            Full name
          </label>
          <input
            id="full_name"
            name="full_name"
            type="text"
            required
            autoComplete="name"
            className="w-full border border-stone-300 rounded-lg px-3 py-2 text-stone-700 focus:outline-none focus:border-stone-500 transition-colors"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm text-stone-600 mb-1">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full border border-stone-300 rounded-lg px-3 py-2 text-stone-700 focus:outline-none focus:border-stone-500 transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm text-stone-600 mb-1"
          >
            Password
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
          <label
            htmlFor="confirm_password"
            className="block text-sm text-stone-600 mb-1"
          >
            Confirm password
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

        <div>
          <label htmlFor="phone" className="block text-sm text-stone-600 mb-1">
            Phone{" "}
            <span className="text-stone-400">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="w-full border border-stone-300 rounded-lg px-3 py-2 text-stone-700 focus:outline-none focus:border-stone-500 transition-colors"
          />
        </div>

        {error && (
          <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-stone-700 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-stone-800 disabled:opacity-50 transition-colors"
        >
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>
    </main>
  );
}
