"use client";

export default function ProductCard({ product }: any) {
  return (
    <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 hover:scale-105 transition duration-300 shadow-xl">
      <img
        src={product.image}
        className="h-40 w-full object-cover rounded-lg mb-4"
      />
      <h2 className="text-xl font-semibold">{product.name}</h2>
      <p className="text-gray-400 mb-3">${product.price}</p>
      <button className="w-full bg-gradient-to-h from-pink-500 to-purple-500 py-2 rounded-lg hover:opacity-80 transition">
        Add to Cart
      </button>
    </div>
  );
}
