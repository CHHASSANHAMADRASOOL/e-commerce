"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="backdrop-blur-md bg-white/10 border-b border-white/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold rgb-text">VIP Store</h1>

        <div className="flex gap-6">
          <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
          <Link href="/product" className="hover:text-cyan-400 transition">Products</Link>
          <Link href="/cart" className="hover:text-cyan-400 transition">Cart</Link>
          <Link href="/admin/login" className="hover:text-cyan-400 transition">Admin</Link>
        </div>
      </div>
    </nav>
  );
}
