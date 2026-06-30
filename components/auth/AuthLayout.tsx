"use client";

import React from "react";
import { motion } from "framer-motion";
import { Target } from "lucide-react";

export default function AuthLayout({ children, title, subtitle }: { 
  children: React.ReactNode; 
  title: string; 
  subtitle: string; 
}) {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-violet-600/10 blur-[120px] rounded-full" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10"
      >
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center mb-4 shadow-xl shadow-violet-500/10 border border-slate-100">
            <Target className="text-violet-600 w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Ctrl+<span className="text-violet-600">Tomorrow</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-2">
            AI Productivity Companion
          </p>
        </div>

        <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">{title}</h2>
            <p className="text-slate-500 text-sm mt-1">{subtitle}</p>
          </div>
          {children}
        </div>
      </motion.div>
    </div>
  );
}