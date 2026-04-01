import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, register } from "../services/auth";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      if (isLogin) {
        const { userId } = await login(email, password);
        setSuccess(`Logged in! Your User ID: ${userId}`);
        setTimeout(() => navigate("/"), 1000);
      } else {
        const data = await register(email, password, name);
        setSuccess(`Registered! Your User ID: ${data.user_id} — Now log in.`);
        setIsLogin(true);
      }
    } catch (err) {
      const msg = err.response?.data?.detail || err.message || "Something went wrong";
      setError(typeof msg === "string" ? msg : JSON.stringify(msg));
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-black italic tracking-tighter text-[#00FF9F] font-headline mb-2">
            NIBL
          </h1>
          <p className="text-on-surface-variant text-sm">
            Zero-Waste Intelligent Commerce
          </p>
        </div>

        {/* Card */}
        <div className="glass-card rounded-2xl p-8 border border-primary-container/10">
          {/* Tab Switcher */}
          <div className="flex gap-4 mb-8">
            <button
              onClick={() => { setIsLogin(true); setError(""); setSuccess(""); }}
              className={`flex-1 py-3 rounded-xl font-headline font-bold text-sm uppercase tracking-widest transition-all ${
                isLogin
                  ? "bg-primary-container text-on-primary-container"
                  : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => { setIsLogin(false); setError(""); setSuccess(""); }}
              className={`flex-1 py-3 rounded-xl font-headline font-bold text-sm uppercase tracking-widest transition-all ${
                !isLogin
                  ? "bg-primary-container text-on-primary-container"
                  : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high"
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold text-on-surface-variant mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Kuljot Kaur"
                  required={!isLogin}
                  className="w-full p-3 rounded-xl bg-surface-container-lowest text-on-surface text-sm outline-none border border-outline-variant/20 focus:border-primary-container/50 transition-colors"
                />
              </div>
            )}

            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-on-surface-variant mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full p-3 rounded-xl bg-surface-container-lowest text-on-surface text-sm outline-none border border-outline-variant/20 focus:border-primary-container/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-on-surface-variant mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 6 characters"
                required
                minLength={6}
                className="w-full p-3 rounded-xl bg-surface-container-lowest text-on-surface text-sm outline-none border border-outline-variant/20 focus:border-primary-container/50 transition-colors"
              />
            </div>

            {/* Error */}
            {error && (
              <div className="bg-error/10 border border-error/30 text-error text-xs p-3 rounded-lg">
                ❌ {error}
              </div>
            )}

            {/* Success */}
            {success && (
              <div className="bg-green-500/10 border border-green-500/30 text-green-400 text-xs p-3 rounded-lg">
                ✅ {success}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-primary-container text-on-primary-container rounded-xl font-headline font-bold text-sm uppercase tracking-widest hover:brightness-110 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <span className="animate-spin">⏳</span>
              ) : isLogin ? (
                <>
                  <span className="material-symbols-outlined text-lg">login</span>
                  Login
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-lg">person_add</span>
                  Create Account
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-[10px] text-on-surface-variant mt-6 uppercase tracking-widest">
          Built for Hackathon 2026
        </p>
      </div>
    </div>
  );
}
