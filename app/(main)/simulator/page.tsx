"use client";

import React, { useState } from 'react';
import { useGlobal } from "@/context/GlobalContext";
import { Dices, Clock, Moon, RotateCcw, Save } from "lucide-react";
import { motion } from "framer-motion";

export default function WhatIfSimulator() {
  const { gco } = useGlobal();
  const [delay, setDelay] = useState(0);
  const [extraHours, setExtraHours] = useState(0);

  if (!gco) return null;

  const simProb = Math.max(5, Math.min(98, 81 - (delay * 0.5) + (extraHours * 4)));

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center shadow-sm">
            <Dices className="text-blue-600" size={28} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">What-If <span className="text-blue-600">Simulator</span></h1>
        </div>
        <button onClick={() => {setDelay(0); setExtraHours(0);}} className="p-3 bg-white border border-slate-200 shadow-sm rounded-xl text-slate-500 hover:text-slate-900 transition-colors"><RotateCcw size={20} /></button>
      </header>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-7 space-y-8">
          <div className="bg-white border border-slate-100 rounded-3xl p-8 space-y-8 shadow-sm">
            <div className="space-y-4">
              <div className="flex justify-between">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2"><Clock size={16} className="text-amber-500" /> Procrastination Delta</label>
                <span className="font-bold text-amber-500">+{delay} mins</span>
              </div>
              <input type="range" min="0" max="240" step="15" value={delay} onChange={(e) => setDelay(parseInt(e.target.value))} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500" />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2"><Moon size={16} className="text-blue-600" /> Overtime Injection</label>
                <span className="font-bold text-blue-600">+{extraHours} hours</span>
              </div>
              <input type="range" min="0" max="6" step="1" value={extraHours} onChange={(e) => setExtraHours(parseInt(e.target.value))} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5 flex flex-col gap-8">
          <div className="bg-white border border-slate-100 shadow-sm rounded-3xl p-8 text-center flex-1">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-4">Hypothetical Success</span>
            <motion.div animate={{ color: simProb > 50 ? "#059669" : "#e11d48" }} className="text-7xl lg:text-8xl font-bold tracking-tighter">{simProb}%</motion.div>
            <p className="text-sm text-slate-500 mt-4 leading-relaxed font-medium">
              Based on historical <span className="text-violet-600 font-bold">Consistency Score 0.72</span>, this scenario results in {simProb > 70 ? 'high' : 'low'} recovery confidence.
            </p>
          </div>
          <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-4 rounded-2xl shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 transition-colors">
            <Save size={18} /> Commit Scenario to Reality
          </button>
        </div>
      </div>
    </div>
  );
}