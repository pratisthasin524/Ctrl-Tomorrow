"use client";
import { motion } from "framer-motion";

export default function SuccessMeter({ probability }: { probability: number }) {
  const circumference = 2 * Math.PI * 80;
  const strokeDashoffset = circumference - (probability / 100) * circumference;

  const glassClass = "bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)]";

  return (
    <motion.div whileHover={{ y: -2 }} className={`relative flex items-center justify-center p-6 rounded-3xl ${glassClass} transition-all`}>
      <svg className="w-48 h-48 transform -rotate-90 filter drop-shadow-sm">
        <circle cx="96" cy="96" r="80" stroke="rgba(255,255,255,0.4)" strokeWidth="12" fill="transparent" />
        <motion.circle
          cx="96" cy="96" r="80" strokeWidth="12" fill="transparent" strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          stroke={probability > 60 ? "#8b5cf6" : probability > 35 ? "#f59e0b" : "#f43f5e"}
          strokeLinecap="round"
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center drop-shadow-sm">
        <span className="text-4xl font-bold text-slate-900">{Math.round(probability)}%</span>
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1">Project Success Rate</span>
      </div>
    </motion.div>
  );
}
