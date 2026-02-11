import Navbar from "./components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-hd from-black via-gray-900 to-black">

        <h1 className="text-6xl font-extrabold rgb-text mb-6">
          Premium E-Commerce
        </h1>

        <p className="text-gray-400 max-w-xl mb-10">
          Luxury products. Premium experience. Advanced dashboard.
        </p>

        <div className="flex gap-6">
          <Link
            href="/product"
            className="px-6 py-3 rounded-xl bg-gradient-to-h from-purple-500 to-cyan-500 hover:scale-110 transition duration-300 shadow-lg"
          >
            Explore Products
          </Link>

          <Link
            href="/admin/login"
            className="px-6 py-3 rounded-xl border border-cyan-500 hover:bg-cyan-500 hover:text-black transition duration-300"
          >
            Admin Panel
          </Link>
        </div>

      </main>
    </>
  );
}
