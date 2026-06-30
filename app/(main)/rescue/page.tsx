"use client";

import React from 'react';
import { useGlobal } from "@/context/GlobalContext";
import { Scissors, AlertTriangle, Zap, HeartPulse, ArrowRight, ShieldCheck } from "lucide-react";

export default function RescueCenter() {
  const { gco } = useGlobal();

  if (!gco) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <header className="flex items-center gap-6 p-8 bg-rose-500/10 border border-rose-500/20 rounded-[2.5rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10"><HeartPulse size={120} className="text-rose-500" /></div>
        <div className="w-16 h-16 bg-rose-500 rounded-2xl flex items-center justify-center animate-pulse shadow-[0_0_30px_rgba(244,63,94,0.4)]">
          <AlertTriangle size={32} className="text-slate-950" />
        </div>
        <div className="z-10">
          <h1 className="text-4xl font-black text-rose-500 uppercase italic tracking-tighter">Rescue Center</h1>
          <p className="text-rose-400/70 font-bold uppercase tracking-widest text-xs">Emergency Triage Node Active</p>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        {/* Triage Plan */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
              <Scissors size={14} className="text-rose-500" /> Proposed Amputation List
            </h3>
            <div className="space-y-4">
              {gco.tasks.filter(t => t.priority !== 'critical').map(task => (
                <div key={task.id} className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-2xl group">
                  <div>
                    <h4 className="font-bold text-slate-400 line-through">{task.title}</h4>
                    <p className="text-[10px] text-rose-500 uppercase font-black">Saves {task.estimated_mins} mins</p>
                  </div>
                  <div className="text-rose-500/30 group-hover:text-rose-500 transition-colors"><Zap size={18} /></div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
              <ShieldCheck size={14} className="text-emerald-500" /> Critical Core Strategy
            </h3>
            <div className="space-y-4">
              {gco.tasks.filter(t => t.priority === 'critical').map(task => (
                <div key={task.id} className="flex items-center gap-4 p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl">
                  <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center font-black text-slate-950">!</div>
                  <span className="font-bold text-emerald-100">{task.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Panel */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-4">Post-Rescue Success Prob.</span>
            <div className="text-7xl font-black text-emerald-500 mb-2">84%</div>
            <div className="flex items-center justify-center gap-2 text-rose-500 text-xs font-bold mb-8">
              <span>Originally 14%</span> <ArrowRight size={12} /> <span className="text-emerald-500">Recovered</span>
            </div>
            <button className="w-full bg-rose-500 hover:bg-rose-400 text-slate-950 font-black py-4 rounded-2xl transition-all shadow-[0_10px_20px_rgba(244,63,94,0.2)] flex items-center justify-center gap-3">
              Commit to Surgery <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}