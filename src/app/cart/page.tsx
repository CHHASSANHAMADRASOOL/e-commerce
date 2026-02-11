"use client";
import { useEffect, useState } from "react";

export default function Cart() {
  const [cart,setCart] = useState<any[]>([]);

  useEffect(()=>{
    setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
  },[]);

  return (
    <div className="p-10">
      <h1 className="text-3xl mb-6">Cart</h1>
      {cart.map((c,i)=>(
        <div key={i}>{c.name} - ${c.price}</div>
      ))}
    </div>
  );
}
