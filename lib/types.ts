export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  imageUrl: string;
  isDeleted: boolean;
};

export type Order = {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  totalPrice: number;
  status: "pending" | "paid" | "shipped";
  createdAt: string;
};

export type Role = "admin" | "customer";

export type Session = {
  name: string;
  role: Role;
};
