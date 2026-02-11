"use client";
import { useEffect, useState } from "react";
import { Product } from "../lib/data";





export default function ProductPage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("products");
    setProducts(saved ? JSON.parse(saved) : []);
  }, []);

  const addToCart = (p: Product) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push(p);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-10">
      {products.map(p => (
        <div key={p.id} className="border p-4 rounded-lg bg-white/5 backdrop-blur-xl border-white/10 text-white shadow-lg">
          <img src={p.image} className="h-40 mx-auto" />
          <h2 className="text-xl mt-2">{p.name}</h2>
          <p>${p.price}</p>
          <button onClick={() => addToCart(p)} className="px-6 py-3 rounded-xl text-white font-semibold border border-white/20 transition hover:bg-white/10 mt-2">
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}
