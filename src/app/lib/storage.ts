// ✅ lib/storage.ts

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

// ✅ GET CART
export const getCart = (): CartItem[] => {
  if (typeof window === "undefined") return [];

  const cart = localStorage.getItem("cart");
  return cart ? JSON.parse(cart) : [];
};

// ✅ SAVE CART
export const saveCart = (cart: CartItem[]) => {
  if (typeof window === "undefined") return;

  localStorage.setItem("cart", JSON.stringify(cart));
};

import { Product } from "./data";

// ✅ Get Products from localStorage
export const getProducts = (): Product[] => {
  if (typeof window === "undefined") return [];

  const stored = localStorage.getItem("products");
  return stored ? JSON.parse(stored) : [];
};

// ✅ Save Products to localStorage
export const saveProducts = (products: Product[]) => {
  if (typeof window === "undefined") return;

  localStorage.setItem("products", JSON.stringify(products));
};
