"use client";

import React, { useState, useEffect } from "react";
import { useGlobal } from "@/context/GlobalContext";
import SuccessMeter from "@/components/dashboard/SuccessMeter";
import FocusCard from "@/components/dashboard/FocusCard";
import NegotiationModal from "@/components/dashboard/NegotiationModal";
import { Clock, Zap, Target, Loader2, Sparkles, AlertTriangle, Bot, MessageSquareWarning } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Task } from "@/types";

export default function DashboardPage() {
  const { gco, loading, user } = useGlobal();
  const [initializing, setInitializing] = useState(false);
  const [copilotState, setCopilotState] = useState<"idle" | "rescuing" | "scheduling">("idle");
  const [displayTasks, setDisplayTasks] = useState<Task[]>([]);
  const [showNegotiation, setShowNegotiation] = useState(false);
  const [recentDocs, setRecentDocs] = useState<any[]>([]);

  useEffect(() => {
    if (gco) {
      setDisplayTasks(gco.tasks);
    }
    if (user) {
      const fetchDocs = async () => {
        try {
          const { collection, query, where, getDocs, orderBy, limit } = await import("firebase/firestore");
          const q = query(collection(db, "documents"), where("userId", "==", user.uid), orderBy("uploadTime", "desc"), limit(3));
          const snapshot = await getDocs(q);
          setRecentDocs(snapshot.docs.map(d => d.data()));
        } catch (e) { console.warn(e); }
      };
      fetchDocs();
    }
  }, [gco, user]);

  if (loading) {
    return <div className="h-full w-full flex items-center justify-center text-violet-500 font-medium bg-transparent"><Loader2 className="animate-spin mr-2" /> Syncing AI Swarm...</div>;
  }

  const handleCreateProject = async () => {
    if (!user) return;
    setInitializing(true);
    const projectRef = doc(db, "active_projects", user.uid);
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 3); 
    
    await setDoc(projectRef, {
      project_id: "demo-project",
      project_name: "Ctrl+Tomorrow Workspace",
      current_risk_score: 0.1,
      velocity: 1.0,
      deadline: futureDate,
      status: "normal",
      last_update: serverTimestamp(),
      tasks: [
        { 
          id: "t1", 
          title: "Finalize Presentation Deck", 
          status: "pending", 
          estimated_mins: 60, 
          priority: "critical", 
          cognitive_load: "high",
          sequence_order: 1,
          actual_mins: 0,
          ai_tags: ["Deadline Risk", "High Cognitive Load"],
          ai_reasoning: "Prioritized to #1 because your peak focus window closes in 2 hours and this task dictates project success."
        },
        { 
          id: "t2", 
          title: "Review Financial Models", 
          status: "pending", 
          estimated_mins: 45, 
          priority: "high", 
          cognitive_load: "medium",
          sequence_order: 2,
          actual_mins: 0,
          ai_tags: ["Dependencies Met"],
          ai_reasoning: "Moved to #2. Safe to execute after your primary critical task."
        },
        { 
          id: "t3", 
          title: "Reply to Team Emails", 
          status: "pending", 
          estimated_mins: 15, 
          priority: "low", 
          cognitive_load: "low",
          sequence_order: 3,
          actual_mins: 0,
          ai_tags: ["Low Value", "Distraction Risk"],
          ai_reasoning: "Deprioritized. Recommend batching these at the end of the day to preserve momentum."
        }
      ],
      failure_memory: {
        reason: "Optimism Bias Detected",
        impact_probability: 12,
        missedTasks: 0,
        timeLost: 0,
        intervention_text: "You typically underestimate slide creation by 40%. I've automatically added 20 buffer minutes to Task 1."
      }
    });
    setInitializing(false);
  };

  const handleAutoSchedule = () => {
    setCopilotState("scheduling");
    setTimeout(() => {
      setCopilotState("idle");
    }, 2500);
  };

  const handleRescueMode = () => {
    setCopilotState("rescuing");
    setTimeout(() => {
      setDisplayTasks(prev => prev.filter(t => t.id !== "t3"));
      setCopilotState("idle");
    }, 3000);
  };

  const glassClass = "bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)]";

  if (!gco) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center">
        <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mb-6 ${glassClass}`}>
          <Target className="text-violet-600 w-10 h-10" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Welcome to Ctrl+Tomorrow</h2>
        <p className="text-slate-600 mb-8 max-w-md font-medium">
          Your AI-powered productivity companion is ready. We proactively assist in planning, prioritizing, and completing tasks before deadlines are missed.
        </p>
        <button 
          onClick={handleCreateProject}
          disabled={initializing}
          className="bg-violet-600 hover:bg-violet-500 text-white font-semibold px-8 py-4 rounded-2xl shadow-lg shadow-violet-600/20 transition-all flex items-center gap-2"
        >
          {initializing ? <Loader2 className="animate-spin w-5 h-5" /> : <Zap className="w-5 h-5" />}
          Initialize AI Workspace
        </button>
      </div>
    );
  }

  const activeTask = displayTasks.find(t => t.status === "in_progress" || t.status === "pending");
  const upcomingTasks = displayTasks.filter(t => t.id !== activeTask?.id && t.status === "pending");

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
    <>
      <NegotiationModal isOpen={showNegotiation} onClose={() => setShowNegotiation(false)} />
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="max-w-7xl mx-auto p-4 lg:p-8 flex flex-col lg:flex-row gap-8 items-start relative z-10"
      >
        {/* LEFT COLUMN: Main Execution & Matrix */}
        <div className="flex-1 w-full space-y-8">
          
          <motion.header variants={itemVariants} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">AI Command Center</h1>
              <p className="text-slate-600 text-sm font-medium mt-1 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse"></span>
                Workspace: {gco.project_name}
              </p>
            </div>
            <div className="flex gap-3">
              <motion.button 
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowNegotiation(true)}
                className={`${glassClass} text-slate-800 hover:bg-white/80 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center gap-2`}
                title="Demo: Trigger Proactive Negotiation"
              >
                <MessageSquareWarning size={16} className="text-rose-500" />
              </motion.button>
              <motion.button 
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAutoSchedule}
                disabled={copilotState !== "idle"}
                className={`${glassClass} text-slate-800 hover:bg-white/80 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center gap-2`}
              >
                <Sparkles size={16} className="text-violet-500" />
                Auto-Schedule
              </motion.button>
            </div>
          </motion.header>

          <motion.div variants={itemVariants}>
            {activeTask ? (
              <FocusCard 
                task={activeTask} 
                onComplete={(id) => console.log("Completing task:", id)} 
              />
            ) : (
              <div className={`${glassClass} rounded-3xl p-12 text-center text-slate-600 font-medium`}>
                All tasks completed. You are ahead of schedule.
              </div>
            )}
          </motion.div>

          {/* AI Prioritized Task Matrix */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wider">
              <Clock className="text-violet-500" size={18} /> Dynamic Task Matrix
            </h3>
            
            <div className="grid gap-4">
              <AnimatePresence>
                {upcomingTasks.map((task) => (
                  <motion.div 
                    key={task.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, x: -20 }}
                    whileHover={{ y: -2 }}
                    className={`${glassClass} p-5 lg:p-6 rounded-2xl group transition-all`}
                  >
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-3">
                      <div className="flex items-center gap-4">
                        <div className={`w-2.5 h-2.5 rounded-full shadow-sm ${task.priority === 'critical' ? 'bg-rose-500' : task.priority === 'high' ? 'bg-amber-500' : 'bg-blue-500'}`} />
                        <span className="text-base font-bold text-slate-900">{task.title}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {task.ai_tags?.map(tag => (
                          <span key={tag} className="text-[10px] font-bold px-2 py-1 rounded-md bg-white/50 text-slate-600 border border-white/60 uppercase tracking-wider shadow-sm">
                            {tag}
                          </span>
                        ))}
                        <span className="text-xs font-bold text-slate-700 bg-white/80 border border-white/60 shadow-sm px-3 py-1.5 rounded-md flex items-center gap-1">
                          <Clock size={12}/> {task.estimated_mins}m
                        </span>
                      </div>
                    </div>
                    
                    {task.ai_reasoning && (
                      <div className="mt-3 pl-6 border-l-2 border-violet-200 flex items-start gap-2">
                        <Sparkles size={14} className="text-violet-500 mt-0.5 shrink-0" />
                        <p className="text-sm text-slate-700 font-medium leading-relaxed">{task.ai_reasoning}</p>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            
            {upcomingTasks.length === 0 && !activeTask && (
               <div className="text-center p-8 text-slate-500 font-medium">Matrix is empty.</div>
            )}
          </motion.div>
        </div>

        {/* RIGHT COLUMN: AI Copilot & Telemetry */}
        <motion.div variants={itemVariants} className="w-full lg:w-80 shrink-0 space-y-6">
          
          {/* AI Copilot Widget */}
          <motion.div whileHover={{ y: -4 }} className="bg-gradient-to-br from-violet-600 to-indigo-700 rounded-3xl p-6 text-white shadow-[0_20px_40px_rgb(124,58,237,0.25)] relative overflow-hidden transition-all">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/20 rounded-full blur-3xl -mr-10 -mt-10 mix-blend-overlay"></div>
            
            <div className="flex items-center gap-3 mb-6 relative z-10">
              {/* The Animated AI Brain Orb */}
              <div className="relative">
                <div className="absolute inset-0 bg-white/30 rounded-xl blur animate-ping" style={{ animationDuration: '3s' }} />
                <div className="p-2.5 bg-white/10 rounded-xl backdrop-blur-md border border-white/30 relative shadow-inner">
                  <Bot className="w-5 h-5 text-white" />
                </div>
              </div>
              <div>
                <h3 className="font-bold tracking-tight text-lg">AI Copilot</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-[10px] font-bold text-violet-200 uppercase tracking-wider">Live Telemetry</span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 border border-white/20 shadow-inner rounded-2xl p-4 mb-6 relative z-10 backdrop-blur-xl">
              <AnimatePresence mode="wait">
                {copilotState === "idle" && (
                  <motion.div key="idle" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
                    <p className="text-sm font-medium leading-relaxed text-violet-50">
                      <strong className="block text-white mb-1.5 flex items-center gap-1.5"><Zap size={14} className="text-amber-300"/> Optimism Bias Detected</strong>
                      {gco.failure_memory?.intervention_text || "You are currently optimized. Maintain current velocity."}
                    </p>
                  </motion.div>
                )}
                {copilotState === "scheduling" && (
                  <motion.div key="sched" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="flex items-center gap-3">
                    <Loader2 className="animate-spin text-white w-5 h-5" />
                    <p className="text-sm font-medium text-white">Calculating trajectory...</p>
                  </motion.div>
                )}
                {copilotState === "rescuing" && (
                  <motion.div key="rescue" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-amber-300">
                      <Loader2 className="animate-spin w-4 h-4" />
                      <p className="text-sm font-bold">Initiating Rescue Protocol...</p>
                    </div>
                    <p className="text-xs text-violet-100 font-medium leading-relaxed">Amputating low-priority tasks to guarantee deadline success.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleRescueMode}
              disabled={copilotState !== "idle"}
              className="w-full bg-white text-indigo-700 hover:bg-slate-50 font-bold py-3.5 rounded-xl transition-colors shadow-lg flex items-center justify-center gap-2 relative z-10"
            >
              <AlertTriangle size={18} /> Trigger Rescue Mode
            </motion.button>
          </motion.div>

          {/* Telemetry */}
          <SuccessMeter probability={(1 - (gco.current_risk_score || 0.1)) * 100} />

          <div className="grid grid-cols-2 gap-4">
            <motion.div whileHover={{ y: -2 }} className={`${glassClass} p-5 rounded-2xl text-center`}>
              <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1 tracking-wider">AI Velocity</span>
              <span className="text-2xl font-bold text-slate-900">{gco.velocity}x</span>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} className={`${glassClass} p-5 rounded-2xl text-center`}>
              <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1 tracking-wider">Risk Shift</span>
              <span className="text-2xl font-bold text-violet-600">+{gco.failure_memory?.impact_probability || 0}%</span>
            </motion.div>
          </div>

          {/* Recent Documents Card */}
          <motion.div variants={itemVariants} className={`${glassClass} p-6 rounded-3xl mt-6`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 tracking-tight">Recent Documents</h3>
              <a href="/document-assistant" className="text-xs font-bold text-violet-600 hover:text-violet-700">Scan New</a>
            </div>
            <div className="space-y-3">
              {recentDocs.length === 0 ? (
                <p className="text-sm text-slate-500 font-medium py-2">No documents scanned yet.</p>
              ) : (
                recentDocs.map((doc, idx) => (
                  <div key={idx} className="bg-white/80 p-3 rounded-xl border border-slate-100 flex items-start gap-3">
                    <div className="p-2 bg-violet-50 text-violet-600 rounded-lg shrink-0">
                      <Sparkles size={14} />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-sm font-bold text-slate-800 truncate">{doc.fileName}</p>
                      <p className="text-xs text-slate-500 truncate mt-0.5">{doc.tasks?.length || 0} tasks found</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>

        </motion.div>
      </motion.div>
    </>
  );
}