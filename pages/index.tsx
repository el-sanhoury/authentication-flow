import React, { useState } from "react";
import Layout from "../components/Layout";
import Input from "../components/Input";
import { api } from "../lib/api";
import { saveToken } from "../lib/auth";
import { useRouter } from "next/router";
import { AxiosError } from "axios";
import { Link } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const form = new FormData();
      form.append("email", email);
      form.append("password", password);

      const res = await api.post("/auth/login", form);
      const token = res.data?.data?.token || res.data?.token || "";
      const name = res.data?.data?.name || res.data?.name || "";
      if (!token) throw new Error("No token returned");
      saveToken(token);
      if (name) localStorage.setItem("USER_NAME", name);
      router.push("/dashboard");
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;
      setError(err?.response?.data?.message || err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <h2 style={{ marginBottom: 6 }}>Login</h2>
      <p style={{ marginBottom: 20 }}>Sign in to your account</p>
      <form onSubmit={submit}>
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <div style={{ color: "red", marginBottom: 8 }}>{error}</div>}
        <button
          type="submit"
          disabled={loading}
          style={{ width: "100%", padding: 12, borderRadius: 8 }}
        >
          {loading ? "Signing in…" : "Sign In"}
        </button>
      </form>
      <div style={{ marginTop: 14, textAlign: "center" }}>
        <Link href="/register">Create account</Link>
      </div>
    </Layout>
  );
}
