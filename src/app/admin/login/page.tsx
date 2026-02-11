"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLogin(){
  const [pass,setPass] = useState("");
  const router = useRouter();

  const login = ()=>{
    if(pass === "admin123"){
      localStorage.setItem("admin","true");
      router.push("/admin/dashboard");
    } else alert("Wrong password");
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="p-6 border rounded-lg rgb">
        <input type="password" onChange={e=>setPass(e.target.value)} className="border p-2"/>
        <button onClick={login} className="btn ml-2">Login</button>
      </div>
    </div>
  );
}
