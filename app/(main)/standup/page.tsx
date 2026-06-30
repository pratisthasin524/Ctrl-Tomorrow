"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sun, Target, BrainCircuit, Activity, CheckCircle2, ChevronRight, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { useGlobal } from "@/context/GlobalContext";

export default function StandupPage() {
  const router = useRouter();
  const { user } = useGlobal();
  
  const firstName = user?.displayName ? user.displayName.split(" ")[0] : "there";
  
  const glassClass = "bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)]";

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="max-w-5xl mx-auto p-4 lg:p-8"
    >
      <motion.div variants={itemVariants} className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-amber-100 text-amber-500 rounded-2xl flex items-center justify-center shadow-inner">
          <Sun className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Good morning, {firstName}.</h1>
          <p className="text-slate-600 font-medium">Your AI Daily Stand-up is ready.</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Metric 1 */}
        <motion.div variants={itemVariants} className={`${glassClass} p-6 rounded-3xl relative overflow-hidden group`}>
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-violet-400/10 rounded-full blur-2xl group-hover:bg-violet-400/20 transition-all" />
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-violet-50 rounded-xl text-violet-600"><Target className="w-5 h-5" /></div>
            <h3 className="font-bold text-slate-700 text-sm uppercase tracking-wider">Est. Workload</h3>
          </div>
          <p className="text-4xl font-bold text-slate-900">4<span className="text-xl text-slate-400 font-semibold mx-1">h</span>20<span className="text-xl text-slate-400 font-semibold ml-1">m</span></p>
        </motion.div>

        {/* Metric 2 */}
        <motion.div variants={itemVariants} className={`${glassClass} p-6 rounded-3xl relative overflow-hidden group`}>
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-400/10 rounded-full blur-2xl group-hover:bg-emerald-400/20 transition-all" />
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-50 rounded-xl text-emerald-600"><CheckCircle2 className="w-5 h-5" /></div>
            <h3 className="font-bold text-slate-700 text-sm uppercase tracking-wider">Success Confidence</h3>
          </div>
          <p className="text-4xl font-bold text-slate-900">87<span className="text-xl text-slate-400 font-semibold ml-1">%</span></p>
        </motion.div>

        {/* Metric 3 */}
        <motion.div variants={itemVariants} className={`${glassClass} p-6 rounded-3xl relative overflow-hidden group`}>
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-400/10 rounded-full blur-2xl group-hover:bg-blue-400/20 transition-all" />
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-50 rounded-xl text-blue-600"><Activity className="w-5 h-5" /></div>
            <h3 className="font-bold text-slate-700 text-sm uppercase tracking-wider">Focus Score</h3>
          </div>
          <div className="flex items-end gap-3">
            <p className="text-4xl font-bold text-slate-900">92<span className="text-xl text-slate-400 font-semibold ml-1">/100</span></p>
            <p className="text-sm font-bold text-emerald-500 mb-1">+4 from yesterday</p>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <BrainCircuit className="text-violet-500 w-5 h-5" />
            <h2 className="text-xl font-bold text-slate-900">Energy-Optimized Schedule</h2>
          </div>
          
          <div className="space-y-4">
            <div className={`${glassClass} p-5 rounded-2xl flex gap-4 items-center`}>
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-rose-400 to-orange-500 text-white flex flex-col items-center justify-center shrink-0 shadow-md">
                <span className="text-xs font-bold uppercase opacity-80">9 AM</span>
                <span className="font-bold">Peak</span>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-900 text-lg">Finalize Presentation Deck</h4>
                <p className="text-sm text-slate-600 font-medium">Scheduled during your peak morning energy window. High cognitive load.</p>
              </div>
              <span className="bg-rose-100 text-rose-700 text-[10px] font-bold px-2 py-1 rounded uppercase">Critical</span>
            </div>

            <div className={`${glassClass} p-5 rounded-2xl flex gap-4 items-center`}>
              <div className="w-16 h-16 rounded-xl bg-slate-100 text-slate-600 flex flex-col items-center justify-center shrink-0 border border-slate-200">
                <span className="text-xs font-bold uppercase opacity-80">1 PM</span>
                <span className="font-bold">Dip</span>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-900 text-lg">Reply to Team Emails</h4>
                <p className="text-sm text-slate-600 font-medium">Batched into your post-lunch energy dip. Low cognitive load.</p>
              </div>
              <span className="bg-slate-200 text-slate-600 text-[10px] font-bold px-2 py-1 rounded uppercase">Low Priority</span>
            </div>
            
            <div className={`${glassClass} p-5 rounded-2xl flex gap-4 items-center`}>
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 text-white flex flex-col items-center justify-center shrink-0 shadow-md">
                <span className="text-xs font-bold uppercase opacity-80">3 PM</span>
                <span className="font-bold">Flow</span>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-900 text-lg">Review Financial Models</h4>
                <p className="text-sm text-slate-600 font-medium">Placed in your afternoon flow state. Medium cognitive load.</p>
              </div>
              <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-1 rounded uppercase">High</span>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-6">
           <div className="bg-violet-600 rounded-3xl p-8 text-white shadow-xl shadow-violet-600/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/20 rounded-full blur-3xl -mr-10 -mt-10 mix-blend-overlay"></div>
            
            <Zap className="w-10 h-10 text-amber-300 mb-6 relative z-10" />
            
            <h3 className="text-2xl font-bold mb-4 relative z-10">Ready to execute?</h3>
            <p className="text-violet-100 font-medium leading-relaxed mb-8 relative z-10">
              I&apos;ve blocked your calendar and silenced non-essential notifications for your 9 AM deep work session.
            </p>
            
            <button 
              onClick={() => router.push("/dashboard")}
              className="w-full bg-white text-violet-700 hover:bg-slate-50 font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 relative z-10 hover:scale-[1.02] active:scale-[0.98]"
            >
              Start My Day <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
