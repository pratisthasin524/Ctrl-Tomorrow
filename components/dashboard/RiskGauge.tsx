"use client";
import { AlertTriangle } from "lucide-react";

export default function RiskGauge({ score }: { score: number }) {
  return (
    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl">
      <div className="flex justify-between items-center mb-6">
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Risk Auditor</span>
        <AlertTriangle className={score > 0.5 ? "text-rose-500" : "text-amber-500"} size={16} />
      </div>
      <div className="space-y-4">
        <div className="flex justify-between items-end">
          <span className="text-2xl font-black text-white">{(score * 100).toFixed(0)}%</span>
          <span className="text-[10px] font-bold text-slate-500 uppercase">Threat Level</span>
        </div>
        <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-1000 ${score > 0.5 ? 'bg-rose-500' : 'bg-amber-500'}`}
            style={{ width: `${score * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
