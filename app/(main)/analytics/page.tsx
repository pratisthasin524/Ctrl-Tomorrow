"use client";

import React, { useState, useEffect } from 'react';
import { useGlobal } from "@/context/GlobalContext";
import { 
  BarChart3, TrendingUp, Target, Activity, 
  History, BrainCircuit, AlertCircle 
} from "lucide-react";
import { motion } from "framer-motion";

export default function AnalyticsPage() {
  const { user, gco } = useGlobal();
  const [insight, setInsight] = useState("Analyzing historical performance data...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBehavioralAutopsy = async () => {
      try {
        const response = await fetch('/api/gemini', {
          method: 'POST',
          body: JSON.stringify({
            mode: 'analytics',
            context: gco,
            prompt: "Perform a behavioral autopsy on my last 30 days of performance."
          })
        });
        const data = await response.json();
        setInsight(data.content);
      } catch {
        setInsight("System Error: Could not reach Behavioral Auditor.");
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchBehavioralAutopsy();
  }, [user, gco]);

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      <header>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Behavioral <span className="text-violet-600">Intel</span>
        </h1>
        <p className="text-slate-500 text-sm font-medium mt-1">Node Archive: Statistical Autopsy</p>
      </header>

      {/* Primary Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Completion Rate", val: "78%", icon: Target, color: "text-violet-600", bg: "bg-violet-50" },
          { label: "Avg. Velocity", val: "0.82x", icon: TrendingUp, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Rescue Freq.", val: "3", icon: Activity, color: "text-rose-600", bg: "bg-rose-50" },
          { label: "Consistency Score", val: "0.72", icon: BarChart3, color: "text-emerald-600", bg: "bg-emerald-50" },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2.5 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={20} />
              </div>
            </div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{stat.label}</p>
            <p className={`text-3xl font-bold text-slate-900 mt-1`}>{stat.val}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Gemini Behavioral Insights */}
        <div className="col-span-12 lg:col-span-7">
          <div className="bg-white border border-slate-100 shadow-sm rounded-[2.5rem] p-8 h-full relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 text-violet-600"><BrainCircuit size={160} /></div>
            <h3 className="text-sm font-bold text-violet-600 tracking-wider mb-6 flex items-center gap-2">
              <BrainCircuit size={18} /> Gemini Behavioral Autopsy
            </h3>
            {loading ? (
              <div className="space-y-4">
                <div className="h-4 bg-slate-100 animate-pulse rounded-md w-3/4" />
                <div className="h-4 bg-slate-100 animate-pulse rounded-md w-1/2" />
              </div>
            ) : (
              <p className="text-lg text-slate-700 leading-relaxed italic relative z-10 font-medium">
                &quot;{insight}&quot;
              </p>
            )}
            <div className="mt-8 flex gap-4">
              <div className="bg-slate-50 border border-slate-100 px-5 py-3 rounded-xl">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Detected Bias</span>
                <span className="text-sm font-bold text-violet-600">Optimism Fallacy</span>
              </div>
              <div className="bg-slate-50 border border-slate-100 px-5 py-3 rounded-xl">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Peak Efficiency</span>
                <span className="text-sm font-bold text-blue-600">09:00 - 11:30 AM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Failure Memory Timeline */}
        <div className="col-span-12 lg:col-span-5">
          <div className="bg-white border border-slate-100 shadow-sm rounded-3xl p-8 h-full">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-8 flex items-center gap-2">
              <History size={18} /> Failure Memory Timeline
            </h3>
            <div className="space-y-8 relative">
              <div className="absolute left-3 top-2 bottom-2 w-px bg-slate-100" />
              {[
                { date: "Yesterday", issue: "Tuesday Afternoon Slump", impact: "-40% Velocity" },
                { date: "Nov 14", issue: "High-Load Paralysis", impact: "Rescue Triggered" },
                { date: "Nov 10", issue: "Feature Creep", impact: "2h Delay" },
              ].map((entry, idx) => (
                <div key={idx} className="relative pl-10 group">
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center z-10 group-hover:border-violet-500 transition-all shadow-sm">
                    <div className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-violet-500 transition-colors" />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase mb-1 block tracking-wider">{entry.date}</span>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">{entry.issue}</h4>
                  <p className="text-xs text-rose-500 font-semibold">{entry.impact}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 p-4 bg-slate-50 border border-slate-100 rounded-2xl flex gap-3 items-center">
              <AlertCircle size={18} className="text-slate-400" />
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Archive sync complete. Data encrypted.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
