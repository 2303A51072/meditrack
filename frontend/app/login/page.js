"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@meditrack.com");
  const [password, setPassword] = useState("Admin123!");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setMessageType("");

    if (!email || !password) {
      setMessage("Email and password are required.");
      setMessageType("error");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE}/api/auth/login`, { email, password });
      const { token, user } = response.data;
      localStorage.setItem("meditrack_token", token);
      localStorage.setItem("meditrack_user", JSON.stringify(user));
      router.push("/admin");
    } catch (error) {
      setMessage(error?.response?.data?.message || "Login failed.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-3xl px-6 py-24">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm shadow-slate-200">
          <h1 className="text-3xl font-semibold text-slate-950">Admin login</h1>
          <p className="mt-3 text-sm text-slate-600">
            Use the seeded admin account to view saved patients and appointment details.
          </p>
          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700">Email</label>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
                placeholder="admin@meditrack.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Password</label>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
                placeholder="Admin123!"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
            {message && (
              <p className={`text-sm ${messageType === 'error' ? 'text-rose-700' : 'text-emerald-700'}`}>
                {message}
              </p>
            )}
          </form>
          <div className="mt-8 rounded-3xl bg-slate-50 p-6 text-sm text-slate-700">
            <p className="font-semibold">Default admin credentials</p>
            <p className="mt-2">Email: admin@meditrack.com</p>
            <p>Password: Admin123!</p>
          </div>
        </div>
      </div>
    </main>
  );
}
