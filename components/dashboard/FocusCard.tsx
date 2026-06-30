"use client";
import { useState, useEffect } from "react";
import { Play, Pause, CheckCircle2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Task } from "@/types";

interface FocusCardProps {
  task: Task & { description?: string; cognitive_load?: string };
  onComplete: (id: string) => void;
}

export default function FocusCard({ task, onComplete }: FocusCardProps) {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive) {
      interval = setInterval(() => setSeconds((s) => s + 1), 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const glassClass = "bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)]";

  return (
    <div className={`${glassClass} rounded-3xl p-6 lg:p-8 relative overflow-hidden transition-all`}>
      <div className="absolute top-0 left-0 w-full h-1 bg-violet-500 opacity-20" />
      <div className="flex flex-col md:flex-row justify-between items-start gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded bg-white shadow-sm text-violet-600 border border-violet-100 text-xs font-bold uppercase tracking-wider">AI Autonomous Focus</span>
            <span className="text-slate-500 text-[10px] font-bold uppercase tracking-wider capitalize">{task.cognitive_load || 'Normal'} Load</span>
          </div>
          <h3 className="text-xl lg:text-2xl font-bold text-slate-900 mb-2">{task.title}</h3>
          <p className="text-slate-600 text-sm leading-relaxed mb-6 font-medium">{task.description || "The AI recommends maintaining strict focus on this objective to preserve project velocity."}</p>
        </div>

        <div className="bg-white/80 p-6 rounded-2xl border border-white/60 text-center min-w-[140px] shadow-sm">
          <div className="text-3xl font-mono font-bold text-violet-600 mb-4 drop-shadow-sm">{formatTime(seconds)}</div>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsActive(!isActive)}
            className={`w-full py-2.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
              isActive ? "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm" : "bg-violet-600 text-white hover:bg-violet-500 shadow-md shadow-violet-600/20"
            }`}
          >
            {isActive ? <Pause size={16} /> : <Play size={16} />} {isActive ? "Pause Focus" : "Start Focus"}
          </motion.button>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-4">
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => onComplete(task.id)} className="flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-100 bg-emerald-50 px-4 py-2 rounded-lg transition-colors border border-emerald-100 shadow-sm">
          <CheckCircle2 size={16} /> Complete Objective
        </motion.button>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex items-center gap-2 text-sm font-semibold text-rose-700 hover:bg-rose-100 bg-rose-50 px-4 py-2 rounded-lg transition-colors border border-rose-100 shadow-sm">
          <AlertCircle size={16} /> Flag Roadblock
        </motion.button>
      </div>
    </div>
  );
}