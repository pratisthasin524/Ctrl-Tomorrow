"use client";
import { Sparkles } from "lucide-react";

export default function RecommendationPill({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-full">
      <Sparkles className="text-emerald-500" size={14} />
      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">{text}</span>
    </div>
  );
}
