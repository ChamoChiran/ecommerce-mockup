"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";

export default function LoginPage() {
  const { login } = useStore();
  const router = useRouter();
  const [name, setName] = useState("");
  const [role, setRole] = useState<"admin" | "customer">("customer");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(name || (role === "admin" ? "Admin User" : "Guest Customer"), role);
    router.push(role === "admin" ? "/admin" : "/shop");
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] grid place-items-center px-6">
      <div className="w-full max-w-sm bg-white border border-slate-200 rounded-2xl shadow-sm p-8">
        <h1 className="text-xl font-semibold text-slate-900 mb-1">Welcome back</h1>
        <p className="text-sm text-slate-500 mb-6">
          Mockup auth — no password. Pick a role to enter that portal.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Name</label>
            <input
              className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Login as</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRole("customer")}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium border transition-colors ${
                  role === "customer"
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
              >
                Customer
              </button>
              <button
                type="button"
                onClick={() => setRole("admin")}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium border transition-colors ${
                  role === "admin"
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
              >
                Admin
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 transition-colors text-white rounded-lg px-3 py-2.5 text-sm font-medium"
          >
            Enter {role === "admin" ? "Admin Dashboard" : "Shop"}
          </button>
        </form>
      </div>
    </div>
  );
}
