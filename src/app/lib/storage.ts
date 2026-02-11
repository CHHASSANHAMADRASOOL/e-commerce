import { Product } from "./data";

export const saveProducts = (items: Product[]) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("products", JSON.stringify(items));
  }
};

export const getProducts = (): Product[] => {
  if (typeof window !== "undefined") {
    const data = localStorage.getItem("products");
    return data ? JSON.parse(data) : [];
  }
  return [];
};
