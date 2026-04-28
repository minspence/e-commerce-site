"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { login, loginWithGoogle } from "./actions";

function LoginForm() {
  const searchParams = useSearchParams();
  const urlError = searchParams.get("error");
  const [error, setError] = useState<string | null>(
    urlError === "oauth_failed" ? "Google sign-in failed. Please try again." : null
  );
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const result = await login(new FormData(e.currentTarget));
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <main className="max-w-md mx-auto px-6 py-20">
      <h1 className="text-2xl font-semibold text-stone-700 mb-2">Sign in</h1>
      <p className="text-sm text-stone-400 mb-8">
        Don&apos;t have an account?{" "}
        <Link
          href="/auth/signup"
          className="text-stone-600 underline hover:text-stone-800"
        >
          Create one
        </Link>
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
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
            autoComplete="current-password"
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
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-stone-200" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-white px-3 text-stone-400">or</span>
        </div>
      </div>

      <form action={loginWithGoogle}>
        <button
          type="submit"
          className="w-full border-2 border-stone-300 rounded-lg py-2.5 text-sm text-stone-600 hover:border-stone-500 hover:text-stone-800 transition-colors"
        >
          Continue with Google
        </button>
      </form>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
