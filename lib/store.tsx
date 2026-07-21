"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Product, Order, Session } from "./types";

const SEED_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Band Tour T-Shirt",
    description: "Black cotton tee, 2026 world tour print.",
    price: 29.99,
    stock: 42,
    category: "Apparel",
    imageUrl: "https://picsum.photos/seed/tshirt/400/400",
    isDeleted: false,
  },
  {
    id: "2",
    name: "Vinyl Record - Live Sessions",
    description: "Limited pressing, 180g vinyl.",
    price: 34.5,
    stock: 15,
    category: "Music",
    imageUrl: "https://picsum.photos/seed/vinyl/400/400",
    isDeleted: false,
  },
  {
    id: "3",
    name: "Tour Poster",
    description: "18x24 matte print, signed reprint.",
    price: 15.0,
    stock: 0,
    category: "Collectibles",
    imageUrl: "https://picsum.photos/seed/poster/400/400",
    isDeleted: false,
  },
];

type CartItem = { productId: string; quantity: number };

type StoreState = {
  session: Session | null;
  login: (name: string, role: "admin" | "customer") => void;
  logout: () => void;

  products: Product[];
  addProduct: (p: Omit<Product, "id" | "isDeleted">) => void;
  updateProduct: (id: string, p: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  cart: CartItem[];
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;

  orders: Order[];
  checkout: () => void;
};

const StoreContext = createContext<StoreState | null>(null);

const LS_KEY = "ecommerce-mockup-state";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed.session) setSession(parsed.session);
        if (parsed.products) setProducts(parsed.products);
        if (parsed.cart) setCart(parsed.cart);
        if (parsed.orders) setOrders(parsed.orders);
      } catch {}
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(LS_KEY, JSON.stringify({ session, products, cart, orders }));
  }, [session, products, cart, orders, loaded]);

  const login = (name: string, role: "admin" | "customer") => setSession({ name, role });
  const logout = () => setSession(null);

  const addProduct: StoreState["addProduct"] = (p) => {
    setProducts((prev) => [
      ...prev,
      { ...p, id: crypto.randomUUID(), isDeleted: false },
    ]);
  };

  const updateProduct: StoreState["updateProduct"] = (id, p) => {
    setProducts((prev) => prev.map((item) => (item.id === id ? { ...item, ...p } : item)));
  };

  const deleteProduct: StoreState["deleteProduct"] = (id) => {
    setProducts((prev) => prev.map((item) => (item.id === id ? { ...item, isDeleted: true } : item)));
  };

  const addToCart: StoreState["addToCart"] = (productId) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.productId === productId);
      if (existing) {
        return prev.map((c) => (c.productId === productId ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [...prev, { productId, quantity: 1 }];
    });
  };

  const removeFromCart: StoreState["removeFromCart"] = (productId) => {
    setCart((prev) => prev.filter((c) => c.productId !== productId));
  };

  const clearCart = () => setCart([]);

  const checkout: StoreState["checkout"] = () => {
    const newOrders: Order[] = cart.map((item) => {
      const product = products.find((p) => p.id === item.productId)!;
      return {
        id: crypto.randomUUID(),
        productId: product.id,
        productName: product.name,
        quantity: item.quantity,
        totalPrice: product.price * item.quantity,
        status: "paid",
        createdAt: new Date().toISOString(),
      };
    });

    setProducts((prev) =>
      prev.map((p) => {
        const item = cart.find((c) => c.productId === p.id);
        return item ? { ...p, stock: Math.max(0, p.stock - item.quantity) } : p;
      })
    );

    setOrders((prev) => [...newOrders, ...prev]);
    clearCart();
  };

  return (
    <StoreContext.Provider
      value={{
        session,
        login,
        logout,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        orders,
        checkout,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
