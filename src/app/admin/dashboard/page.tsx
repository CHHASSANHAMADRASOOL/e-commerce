"use client";

import { useEffect, useState } from "react";
import { Product } from "../../lib/data";
import { saveProducts, getProducts } from "../../lib/storage";

export default function AdminDashboard() {
  const [items, setItems] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    setItems(getProducts());
  }, []);

  const addProduct = () => {
    if (!name || !price || !image) return;

    const newProduct: Product = {
      id: Date.now(),
      name,
      price: Number(price),
      image,
    };

    const updated = [...items, newProduct];
    setItems(updated);
    saveProducts(updated);

    setName("");
    setPrice("");
    setImage("");
  };

  const deleteProduct = (id: number) => {
    const updated = items.filter((item) => item.id !== id);
    setItems(updated);
    saveProducts(updated);
  };

  return (
    <div className="min-h-screen bg-gradient-to-hd from-black via-gray-900 to-black text-white p-10">

      <h1 className="text-4xl font-bold mb-10 bg-gradient-to-hd from-pink-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
        VIP Admin Dashboard
      </h1>

      {/* Add Product Card */}
      <div className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/20 mb-12 max-w-2xl">
        <h2 className="text-2xl font-semibold mb-6">Add Product</h2>

        <div className="grid gap-4">
          <input
            type="text"
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-3 rounded-lg bg-black/50 border border-gray-600 focus:outline-none"
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="p-3 rounded-lg bg-black/50 border border-gray-600 focus:outline-none"
          />

          <input
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="p-3 rounded-lg bg-black/50 border border-gray-600 focus:outline-none"
          />

          <button
            onClick={addProduct}
            className="bg-gradient-to-hd from-pink-500 to-purple-600 py-3 rounded-lg font-semibold hover:scale-105 transition"
          >
            Add Product
          </button>
        </div>
      </div>

      {/* Product List */}
      <div className="grid md:grid-cols-3 gap-8">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-white/20 hover:scale-105 transition"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-40 w-full object-cover rounded-lg mb-4"
            />

            <h3 className="text-xl font-semibold">{item.name}</h3>
            <p className="text-pink-400 font-bold mb-4">${item.price}</p>

            <button
              onClick={() => deleteProduct(item.id)}
              className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
