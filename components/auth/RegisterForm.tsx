"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/lib/auth-service";
import { Mail, Lock, UserPlus, AlertCircle } from "lucide-react";

export default function RegisterForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (process.env.NEXT_PUBLIC_FIREBASE_API_KEY === "your_key") {
      setError("Please configure real Firebase credentials in .env.local");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await authService.registerWithEmail(email, password);
      router.push("/dashboard");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleRegister} className="space-y-4">
      <div className="space-y-3">
        <div className="relative">
          <Mail className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
          <input 
            type="email" required placeholder="Email Address" 
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-900 focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none transition-all placeholder:text-slate-400"
            value={email} onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="relative">
          <Lock className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
          <input 
            type="password" required placeholder="Create Password" 
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-900 focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none transition-all placeholder:text-slate-400"
            value={password} onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 text-xs font-semibold">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <button 
        type="submit" disabled={loading}
        className="w-full bg-violet-600 hover:bg-violet-500 disabled:bg-slate-300 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm shadow-violet-600/20"
      >
        {loading ? "Creating Profile..." : <><UserPlus className="w-4 h-4" /> Sign Up</>}
      </button>

      <p className="text-center text-sm text-slate-500 mt-6 font-medium">
        Already have an account? <a href="/login" className="text-violet-600 font-semibold hover:underline">Log in</a>
      </p>
    </form>
  );
}
