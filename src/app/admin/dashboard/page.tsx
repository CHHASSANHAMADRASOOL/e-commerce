"use client";

import { useEffect, useState } from "react";
import { Product } from "../../lib/data";
import { getProducts, saveProducts } from "../../lib/storage";

export default function AdminDashboard() {
  const [items, setItems] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    const data = getProducts();
    setItems(data);
  }, []);

  const addProduct = () => {
    if (!name || !price || !image) {
      alert("Fill all fields");
      return;
    }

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
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl font-bold mb-10">
        Admin Dashboard
      </h1>

      {/* Add Product Form */}
      <div className="bg-white/10 p-6 rounded-xl mb-10 space-y-4">
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 bg-black border border-gray-600 rounded-lg"
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full p-3 bg-black border border-gray-600 rounded-lg"
        />

        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="w-full p-3 bg-black border border-gray-600 rounded-lg"
        />

        <button
          onClick={addProduct}
          className="bg-green-500 px-6 py-3 rounded-lg"
        >
          Add Product
        </button>
      </div>

      {/* Product List */}
      <div className="grid md:grid-cols-3 gap-8">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white/10 p-6 rounded-xl"
          >
            <img
              src={item.image}
              className="h-40 w-full object-cover rounded-lg mb-4"
              alt={item.name}
            />
            <h2 className="text-xl font-semibold">
              {item.name}
            </h2>
            <p className="text-pink-400 mb-4">
              ${item.price}
            </p>
            <button
              onClick={() => deleteProduct(item.id)}
              className="bg-red-500 px-4 py-2 rounded-lg"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
