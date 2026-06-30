"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Sidebar from "./Sidebar";
import { useGlobal } from "@/context/GlobalContext";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { user, gco, loading } = useGlobal();
  const router = useRouter();
  
  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  const isRescue = gco?.status === "rescue";

  if (loading || !user) return <div className="h-screen w-screen bg-slate-50 flex items-center justify-center animate-pulse" />;

  return (
    <div className={`flex h-screen overflow-hidden transition-colors duration-1000 bg-slate-50 relative`}>
      {/* Animated Background Mesh for Premium Glassmorphism Feel */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-violet-400/20 blur-[120px] mix-blend-multiply animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] rounded-full bg-blue-400/20 blur-[120px] mix-blend-multiply animate-pulse" style={{ animationDuration: '12s' }} />
        <div className="absolute -bottom-[20%] left-[20%] w-[60%] h-[50%] rounded-full bg-emerald-400/10 blur-[120px] mix-blend-multiply animate-pulse" style={{ animationDuration: '10s' }} />
      </div>

      <Sidebar />
      <main className="flex-1 relative flex flex-col min-w-0 overflow-hidden z-10">
        {isRescue && (
          <div className="w-full bg-rose-600 text-white py-1.5 px-4 text-[11px] font-bold uppercase tracking-wider text-center shadow-sm">
            Critical Emergency: Rescue Mode Active — Triage Sequence Initialized
          </div>
        )}
        <div className="flex-1 overflow-y-auto overflow-x-hidden relative">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="p-4 lg:p-8"
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  );
}