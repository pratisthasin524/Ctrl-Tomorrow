"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Zap, CalendarClock, BrainCircuit, ArrowRight, Target } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-[-20%] left-[20%] w-[60%] h-[60%] bg-violet-600/10 blur-[120px] rounded-full" />
      
      <div className="z-10 max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-xl shadow-violet-500/10 border border-slate-100">
            <Target className="text-violet-600 w-10 h-10" />
          </div>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-slate-900">
          Ctrl+<span className="text-violet-600">Tomorrow</span>
        </h1>
        
        <p className="text-slate-500 text-lg md:text-xl font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
          Take control today. Finish before tomorrow. An AI-powered productivity companion that proactively assists in planning, prioritizing, and completing tasks before deadlines are missed.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Link href="/login" className="w-full md:w-auto px-8 py-4 bg-violet-600 text-white font-semibold rounded-xl shadow-md shadow-violet-600/20 hover:bg-violet-500 transition-all flex items-center justify-center gap-2 group">
              Start Free Trial <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/register" className="w-full md:w-auto px-8 py-4 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center">
              Create Account
          </Link>
        </div>
      </div>

      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl text-left z-10">
        <div className="p-8 bg-white border border-slate-100 shadow-sm rounded-3xl hover:shadow-md transition-shadow">
          <BrainCircuit className="text-violet-500 mb-5 w-8 h-8" />
          <h3 className="font-bold text-lg mb-2">Intelligent Prioritization</h3>
          <p className="text-sm text-slate-500 leading-relaxed">AI dynamically ranks your tasks based on cognitive load, deadlines, and current velocity.</p>
        </div>
        <div className="p-8 bg-white border border-slate-100 shadow-sm rounded-3xl hover:shadow-md transition-shadow">
          <CalendarClock className="text-violet-500 mb-5 w-8 h-8" />
          <h3 className="font-bold text-lg mb-2">Autonomous Scheduling</h3>
          <p className="text-sm text-slate-500 leading-relaxed">Automatically blocks time in your calendar for critical tasks, ensuring deadlines are never missed.</p>
        </div>
        <div className="p-8 bg-white border border-slate-100 shadow-sm rounded-3xl hover:shadow-md transition-shadow">
          <Zap className="text-violet-500 mb-5 w-8 h-8" />
          <h3 className="font-bold text-lg mb-2">Context-Aware Coaching</h3>
          <p className="text-sm text-slate-500 leading-relaxed">Receive personalized productivity recommendations precisely when you start procrastinating.</p>
        </div>
      </div>
    </div>
  );
}
