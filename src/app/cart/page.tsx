"use client";

import { useEffect, useState } from "react";
import { getCart } from "../lib/storage";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [holder, setHolder] = useState("");

  // ✅ Safe cart loading
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedCart = getCart();
      setCart(storedCart || []);
    }
  }, []);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalRs = total * 280;

  const handlePayment = () => {
    if (!cardNumber || !expiry || !cvv || !holder) {
      alert("Please fill all card details");
      return;
    }

    if (cardNumber.length !== 16) {
      alert("Card number must be 16 digits");
      return;
    }

    alert("Payment Successful ✅");

    localStorage.removeItem("cart");
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-hd from-pink-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
          Checkout
        </h1>

        {/* Cart Items */}
        <div className="mb-10">
          {cart.length === 0 ? (
            <p className="text-gray-400">Your cart is empty</p>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between mb-4 bg-white/10 p-4 rounded-xl"
              >
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>Rs {item.price * item.quantity * 280}</span>
              </div>
            ))
          )}
        </div>

        {/* Total */}
        <div className="mb-8 text-xl font-semibold">
          Total Amount:{" "}
          <span className="text-pink-400">Rs {totalRs}</span>
        </div>

        {/* Payment Form */}
        <div className="bg-white/10 p-8 rounded-2xl border border-white/20 space-y-4">

          <input
            type="text"
            placeholder="Card Holder Name"
            value={holder}
            onChange={(e) => setHolder(e.target.value)}
            className="w-full p-3 bg-black border border-gray-600 rounded-lg"
          />

          <input
            type="number"
            placeholder="Card Number"
            maxLength={16}
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            className="w-full p-3 bg-black border border-gray-600 rounded-lg"
          />

          <div className="flex gap-4">
            <input
              type="text"
              placeholder="MM/YY"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
              className="w-1/2 p-3 bg-black border border-gray-600 rounded-lg"
            />

            <input
              type="password"
              placeholder="CVV"
              maxLength={3}
              value={cvv}
              onChange={(e) => setCvv(e.target.value)}
              className="w-1/2 p-3 bg-black border border-gray-600 rounded-lg"
            />
          </div>

          <button
            onClick={handlePayment}
            className="w-full bg-gradient-to-hm from-pink-500 to-purple-600 py-3 rounded-lg font-semibold hover:scale-105 transition"
          >
            Pay Rs {totalRs}
          </button>

        </div>
      </div>
    </div>
  );
}
