import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { useRequireAuth, clearToken } from "../lib/auth";
import router from "next/router";

export default function Dashboard() {
  useRequireAuth("/");
  const [name, setName] = useState("");

  useEffect(() => {
    setName(localStorage.getItem("USER_NAME") || "");
  }, []);

  const logout = () => {
    clearToken();
    window.location.href = "/";
  };

  return (
    <Layout>
      <div style={{ textAlign: "center" }}>
        <h2>Welcome, {name || "User"}</h2>
        <p style={{ marginBottom: 18 }}>You are logged in.</p>

        <div className="flex justify-between">
          <button
          onClick={() => router.push("/products")}
          // style={{ padding: '10px 14px', borderRadius: 8, marginRight: 10 }}
          className="flex items-center justify-center gap-2 bg-[#BE968E] hover:bg-[#be968ea2] text-white px-6 h-[45px] rounded-lg font-medium w-full md:w-auto cursor-pointer"
        >
          Go to Products
        </button>

        <button
          onClick={logout}
          className="flex items-center justify-center gap-2 bg-[#BE968E] hover:bg-[#be968ea2] text-white px-6 h-[45px] rounded-lg font-medium w-full md:w-auto cursor-pointer"
        >
          Sign out
        </button>
        </div>
      </div>
    </Layout>
  );
}
