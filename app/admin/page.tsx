"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { Product } from "@/lib/types";

const emptyForm = {
  name: "",
  description: "",
  price: 0,
  stock: 0,
  category: "",
  imageUrl: "",
};

export default function AdminDashboard() {
  const { products, addProduct, updateProduct, deleteProduct, orders } = useStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const activeProducts = products.filter((p) => !p.isDeleted);

  const startAdd = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  const startEdit = (p: Product) => {
    setForm({
      name: p.name,
      description: p.description,
      price: p.price,
      stock: p.stock,
      category: p.category,
      imageUrl: p.imageUrl,
    });
    setEditingId(p.id);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateProduct(editingId, form);
    } else {
      addProduct(form);
    }
    setShowForm(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Manage products and view orders</p>
        </div>
        <button
          onClick={startAdd}
          className="bg-indigo-600 hover:bg-indigo-700 transition-colors text-white rounded-lg px-4 py-2.5 text-sm font-medium"
        >
          + Add Product
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <Stat label="Products" value={activeProducts.length} />
        <Stat label="Orders" value={orders.length} />
        <Stat label="Revenue" value={`$${orders.reduce((s, o) => s + o.totalPrice, 0).toFixed(2)}`} />
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="border border-slate-200 rounded-2xl p-6 mb-8 grid grid-cols-2 gap-4 bg-white shadow-sm"
        >
          <h2 className="col-span-2 font-semibold text-slate-900 -mb-1">
            {editingId ? "Edit product" : "New product"}
          </h2>
          <input
            required
            placeholder="Name"
            className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm col-span-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <textarea
            placeholder="Description"
            className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm col-span-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <input
            required
            type="number"
            step="0.01"
            placeholder="Price"
            className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: parseFloat(e.target.value) })}
          />
          <input
            required
            type="number"
            placeholder="Stock"
            className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: parseInt(e.target.value) })}
          />
          <input
            placeholder="Category"
            className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />
          <input
            placeholder="Image URL (e.g. Google Drive link)"
            className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
          />

          <div className="col-span-2 flex gap-2 justify-end pt-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2.5 text-sm font-medium border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2.5 text-sm font-medium bg-slate-900 hover:bg-slate-800 transition-colors text-white rounded-lg"
            >
              {editingId ? "Save Changes" : "Add Product"}
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-500 text-xs uppercase tracking-wide">
            <tr>
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Category</th>
              <th className="px-5 py-3 font-medium">Price</th>
              <th className="px-5 py-3 font-medium">Stock</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {activeProducts.map((p) => (
              <tr key={p.id} className="border-t border-slate-100 hover:bg-slate-50/60 transition-colors">
                <td className="px-5 py-3 font-medium text-slate-900">{p.name}</td>
                <td className="px-5 py-3 text-slate-500">{p.category || "—"}</td>
                <td className="px-5 py-3 text-slate-900">${p.price.toFixed(2)}</td>
                <td className="px-5 py-3">
                  {p.stock > 0 ? (
                    <span className="text-slate-700">{p.stock}</span>
                  ) : (
                    <span className="text-red-600 font-medium">Out of stock</span>
                  )}
                </td>
                <td className="px-5 py-3 text-right space-x-4">
                  <button
                    onClick={() => startEdit(p)}
                    className="text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteProduct(p.id)}
                    className="text-red-600 hover:text-red-700 font-medium transition-colors"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {activeProducts.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-slate-400">
                  No products yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="border border-slate-200 rounded-2xl p-5 bg-white shadow-sm">
      <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</div>
      <div className="text-2xl font-bold text-slate-900 mt-1">{value}</div>
    </div>
  );
}
