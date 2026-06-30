"use client";

import React, { useState } from 'react';
import { Calendar, CheckCircle, RefreshCw } from 'lucide-react';

export default function CalendarSync() {
  const [isConnected, setIsConnected] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSync = async () => {
    setLoading(true);
    // In a real app, this would redirect to the Google Auth URL
    // For our shell, we simulate the connection success
    setTimeout(() => {
      setIsConnected(true);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${isConnected ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-800 text-slate-500'}`}>
            <Calendar size={18} />
          </div>
          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-widest">Calendar Sync</h4>
            <p className="text-[10px] text-slate-500 font-bold uppercase">External Awareness</p>
          </div>
        </div>
        {isConnected && <CheckCircle size={14} className="text-emerald-500" />}
      </div>

      <p className="text-[11px] text-slate-400 leading-relaxed mb-4">
        {isConnected 
          ? "Gemini is now monitoring external events to optimize your deadline recovery."
          : "Connect Google Calendar to enable 'Deadline Negotiation' and cross-event triage."}
      </p>

      <button 
        onClick={handleSync}
        disabled={loading}
        className={`w-full py-2.5 rounded-xl text-[10px] font-black uppercase tracking-tighter flex items-center justify-center gap-2 transition-all ${
          isConnected 
          ? "bg-slate-950 border border-slate-800 text-slate-500 hover:text-white" 
          : "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
        }`}
      >
        {loading ? <RefreshCw size={14} className="animate-spin" /> : isConnected ? "Syncing Active" : "Initialize Sync"}
      </button>
    </div>
  );
}