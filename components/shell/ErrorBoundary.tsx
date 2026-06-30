"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";
import { ShieldAlert, RotateCcw } from "lucide-react";

export class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() { return { hasError: true }; }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("LMLS Critical Exception:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="h-screen w-screen bg-slate-950 flex flex-col items-center justify-center p-6">
          <ShieldAlert className="w-16 h-16 text-rose-500 mb-4" />
          <h1 className="text-emerald-500 font-black text-2xl uppercase tracking-tighter">System Breach</h1>
          <p className="text-slate-500 mb-8 text-center max-w-md">The agentic swarm encountered an unrecoverable logic error. State is preserved in Firestore.</p>
          <button onClick={() => window.location.reload()} className="bg-slate-900 border border-slate-800 text-emerald-500 px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-slate-800 transition-all">
            <RotateCcw className="w-4 h-4" /> Reboot Interface
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}