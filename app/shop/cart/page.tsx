"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/lib/store";

export default function CartPage() {
  const { cart, products, removeFromCart, checkout, orders } = useStore();
  const router = useRouter();
  const [placed, setPlaced] = useState(false);

  const items = cart
    .map((c) => ({ ...c, product: products.find((p) => p.id === c.productId)! }))
    .filter((c) => c.product);

  const total = items.reduce((s, i) => s + i.product.price * i.quantity, 0);

  const handleCheckout = () => {
    checkout();
    setPlaced(true);
  };

  if (placed) {
    return (
      <div className="min-h-[calc(100vh-4rem)] grid place-items-center px-6">
        <div className="max-w-sm text-center">
          <div className="w-14 h-14 rounded-full bg-green-100 text-green-600 grid place-items-center mx-auto mb-4 text-2xl">
            ✓
          </div>
          <h1 className="text-xl font-semibold text-slate-900 mb-2">Order placed!</h1>
          <p className="text-slate-500 mb-6">Fake payment accepted. Stock updated.</p>
          <button
            onClick={() => router.push("/shop")}
            className="bg-slate-900 hover:bg-indigo-600 transition-colors text-white rounded-lg px-5 py-2.5 text-sm font-medium"
          >
            Back to shop
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Your Cart</h1>

      {items.length === 0 ? (
        <p className="text-slate-400 text-center py-16">Cart is empty.</p>
      ) : (
        <div className="space-y-3 mb-6">
          {items.map((i) => (
            <div
              key={i.productId}
              className="flex items-center justify-between border border-slate-200 rounded-xl p-4 bg-white shadow-sm"
            >
              <div>
                <div className="font-medium text-slate-900">{i.product.name}</div>
                <div className="text-sm text-slate-500">
                  Qty {i.quantity} × ${i.product.price.toFixed(2)}
                </div>
              </div>
              <button
                onClick={() => removeFromCart(i.productId)}
                className="text-red-600 hover:text-red-700 text-sm font-medium transition-colors"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      {items.length > 0 && (
        <div className="flex items-center justify-between border-t border-slate-200 pt-5">
          <span className="text-lg font-semibold text-slate-900">Total: ${total.toFixed(2)}</span>
          <button
            onClick={handleCheckout}
            className="bg-indigo-600 hover:bg-indigo-700 transition-colors text-white rounded-lg px-5 py-2.5 text-sm font-medium"
          >
            Checkout (fake payment)
          </button>
        </div>
      )}

      {orders.length > 0 && (
        <div className="mt-12">
          <h2 className="font-semibold text-slate-900 mb-3">Order history</h2>
          <div className="space-y-2">
            {orders.map((o) => (
              <div
                key={o.id}
                className="flex items-center justify-between text-sm border border-slate-200 rounded-xl p-3.5 bg-white"
              >
                <span className="text-slate-700">
                  {o.productName} × {o.quantity}
                </span>
                <span className="flex items-center gap-3">
                  <span className="font-medium text-slate-900">${o.totalPrice.toFixed(2)}</span>
                  <span className="text-xs uppercase tracking-wide font-semibold text-green-600 bg-green-50 rounded-full px-2 py-0.5">
                    {o.status}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
