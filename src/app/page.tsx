"use client";

import { useEffect, useState } from "react";
import { Product, products } from "./lib/data";

export default function Home() {
  const [productsState, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(products);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-3xl font-bold mb-8">Products</h1>

      <div className="grid md:grid-cols-3 gap-8">
        {productsState.map((item) => (
          <div key={item.id} className="bg-white/10 p-6 rounded-xl">
            <img src={item.image} className="h-40 w-full object-cover rounded-lg mb-4" />
            <h2 className="text-xl font-semibold">{item.name}</h2>
            <p className="text-pink-400">${item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
