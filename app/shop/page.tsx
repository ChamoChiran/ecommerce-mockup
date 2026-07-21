"use client";

import { useStore } from "@/lib/store";

export default function ShopPage() {
  const { products, addToCart } = useStore();
  const available = products.filter((p) => !p.isDeleted);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Shop</h1>
        <p className="text-slate-500 text-sm mt-1">
          {available.length} product{available.length === 1 ? "" : "s"} available
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {available.map((p) => {
          const outOfStock = p.stock <= 0;
          return (
            <div
              key={p.id}
              className="group border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className={`w-full h-48 object-cover ${outOfStock ? "grayscale opacity-60" : ""}`}
                />
                {outOfStock && (
                  <span className="absolute top-3 right-3 bg-slate-900/80 text-white text-xs font-medium px-2 py-1 rounded-full">
                    Out of stock
                  </span>
                )}
              </div>
              <div className="p-5">
                <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
                  {p.category}
                </span>
                <h3 className="font-semibold text-slate-900 mt-1">{p.name}</h3>
                <p className="text-sm text-slate-500 mt-1 mb-4 line-clamp-2">{p.description}</p>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-900">${p.price.toFixed(2)}</span>
                  {!outOfStock && (
                    <button
                      onClick={() => addToCart(p.id)}
                      className="text-sm bg-slate-900 hover:bg-indigo-600 transition-colors text-white rounded-lg px-3.5 py-2 font-medium"
                    >
                      Add to cart
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {available.length === 0 && (
          <div className="col-span-full text-center py-20 text-slate-400">
            No products available right now.
          </div>
        )}
      </div>
    </div>
  );
}
