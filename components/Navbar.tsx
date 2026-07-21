"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";

export default function Navbar() {
  const { session, logout, cart } = useStore();
  const router = useRouter();
  const cartCount = cart.reduce((n, c) => n + c.quantity, 0);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold text-slate-900">
          <span className="grid place-items-center w-8 h-8 rounded-lg bg-indigo-600 text-white text-sm">
            M
          </span>
          Music Merch Store
        </Link>

        <nav className="flex items-center gap-5 text-sm font-medium text-slate-600">
          {session?.role === "admin" && (
            <Link href="/admin" className="hover:text-slate-900 transition-colors">
              Admin Dashboard
            </Link>
          )}
          {session?.role === "customer" && (
            <>
              <Link href="/shop" className="hover:text-slate-900 transition-colors">
                Shop
              </Link>
              <Link
                href="/shop/cart"
                className="flex items-center gap-1.5 hover:text-slate-900 transition-colors"
              >
                Cart
                {cartCount > 0 && (
                  <span className="grid place-items-center min-w-[1.25rem] h-5 px-1 rounded-full bg-indigo-600 text-white text-xs font-semibold">
                    {cartCount}
                  </span>
                )}
              </Link>
            </>
          )}

          {session ? (
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <span className="text-slate-400">
                {session.name}{" "}
                <span className="uppercase tracking-wide text-[10px] font-semibold text-indigo-600">
                  {session.role}
                </span>
              </span>
              <button
                onClick={handleLogout}
                className="text-red-600 hover:text-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="bg-slate-900 text-white rounded-lg px-4 py-2 hover:bg-slate-800 transition-colors"
            >
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
