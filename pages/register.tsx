import React, { useState } from "react";
import Layout from "../components/Layout";
import Input from "../components/Input";
import { api } from "../lib/api";
import { saveToken } from "../lib/auth";
import { useRouter } from "next/router";
import Link from "next/link";
import { AxiosError } from "axios";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [mobile, setMobile] = useState("");
  const [countryCode, setCountryCode] = useState("971");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password !== passwordConfirm) return setError("Passwords do not match");
    setLoading(true);
    try {
      const form = new FormData();
      form.append("name", name);
      form.append("email", email);
      form.append("password", password);
      form.append("password_confirmation", passwordConfirm);
      form.append("mobile", mobile);
      form.append("mobile_country_code", countryCode);

      const res = await api.post("/auth/register", form);
      const token = res.data?.data?.token || res.data?.token || "";
      const returnedName = res.data?.data?.name || "";
      if (!token) {
        // If API does not return token on registration, redirect to verify page
        router.push("/verify");
        return;
      }
      saveToken(token);
      if (returnedName) localStorage.setItem("USER_NAME", returnedName);
      router.push("/dashboard");
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;
      setError(err.response?.data?.message || err.message || "Register failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <h2 style={{ marginBottom: 6 }}>Create Account</h2>
      <p style={{ marginBottom: 20 }}>Register a new account</p>
      <form onSubmit={submit}>
        <Input
          label="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ flexBasis: 120 }}>
            <Input
              label="Country Code"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              required
            />
          </div>
          <div style={{ flex: 1 }}>
            <Input
              label="Phone Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              required
            />
          </div>
        </div>
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Input
          label="Confirm Password"
          type="password"
          value={passwordConfirm}
          onChange={(e) => setPasswordConfirm(e.target.value)}
          required
        />
        {error && <div style={{ color: "red", marginBottom: 8 }}>{error}</div>}
        <button
          type="submit"
          disabled={loading}
          style={{ width: "100%", padding: 12, borderRadius: 8 }}
        >
          {loading ? "Creating…" : "Create Account"}
        </button>
      </form>
      <div style={{ marginTop: 14, textAlign: "center" }}>
        <Link href="/" style={{ color: "#08f", textDecoration: "underline" }}>
          Already have an account? Sign in
        </Link>
      </div>
    </Layout>
  );
}
