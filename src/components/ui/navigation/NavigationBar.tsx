"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ShoppingBasket, User } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import ShoppingCart from "@/components/ui/ShoppingCart";
import type { User as SupabaseUser } from "@supabase/supabase-js";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "About", href: "/about" },
  { name: "Contact us", href: "#contact" },
];

const classNames = (
  ...classes: (string | undefined | null | false)[]
): string => classes.filter(Boolean).join(" ");

export default function NavigationBar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [user, setUser] = useState<SupabaseUser | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  return (
    <>
      <header>
        <div className="mx-auto flex justify-between items-center p-4">
          {/* Hamburger button */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          {/* Logo */}
          <div>
            <Image src="/logo.png" alt="Logo" width={350} height={75} />
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {user ? (
              <Link
                href="/account/settings"
                aria-label="Account settings"
                className="text-stone-500 hover:text-stone-800 transition-colors"
              >
                <User size={20} />
              </Link>
            ) : (
              <Link
                href="/auth/login"
                className="text-sm text-stone-500 hover:text-stone-800 transition-colors"
              >
                Sign in
              </Link>
            )}
            <button
              type="button"
              aria-label="Open cart"
              onClick={() => setCartOpen(true)}
              className="text-stone-500 hover:text-stone-800 transition-colors"
            >
              <ShoppingBasket size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Nav slide-in panel — same visual pattern as ShoppingCart */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <nav
            className="fixed left-0 top-0 h-full w-full max-w-sm bg-white z-50 shadow-xl flex flex-col"
            style={{
              animation: "slideInLeft 0.25s ease-out",
            }}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100">
              <span className="text-base font-semibold text-stone-700">Menu</span>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="text-stone-400 hover:text-stone-700 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <ul className="flex-1 px-5 py-6 space-y-1">
              {navLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={classNames(
                        "block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-stone-100 text-stone-900"
                          : "text-stone-600 hover:bg-stone-50 hover:text-stone-900"
                      )}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-stone-100 px-5 py-4 space-y-2">
              {user ? (
                <>
                  <Link
                    href="/account/settings"
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm text-stone-600 hover:bg-stone-50 hover:text-stone-900 transition-colors"
                  >
                    Account settings
                  </Link>
                  <Link
                    href="/account/orders"
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm text-stone-600 hover:bg-stone-50 hover:text-stone-900 transition-colors"
                  >
                    Order history
                  </Link>
                  <form action="/auth/signout" method="post">
                    <button
                      type="submit"
                      className="w-full text-left rounded-lg px-3 py-2.5 text-sm text-stone-400 hover:bg-stone-50 hover:text-stone-600 transition-colors"
                    >
                      Sign out
                    </button>
                  </form>
                </>
              ) : (
                <Link
                  href="/auth/login"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm text-stone-600 hover:bg-stone-50 hover:text-stone-900 transition-colors"
                >
                  Sign in
                </Link>
              )}
            </div>
          </nav>
        </>
      )}

      <ShoppingCart isOpen={cartOpen} onClose={() => setCartOpen(false)} />

      <style>{`
        @keyframes slideInLeft {
          from { transform: translateX(-100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
      `}</style>
    </>
  );
}
