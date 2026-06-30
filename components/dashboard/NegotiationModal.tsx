"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, AlertTriangle, ArrowRight, CheckCircle2, Clock, CalendarDays } from "lucide-react";
import { useState } from "react";

export default function NegotiationModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [accepted, setAccepted] = useState(false);

  const handleAccept = () => {
    setAccepted(true);
    setTimeout(() => {
      setAccepted(false);
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white/80 backdrop-blur-xl border border-white shadow-[0_20px_60px_rgb(0,0,0,0.1)] w-full max-w-lg rounded-3xl overflow-hidden relative z-10"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-rose-500 to-orange-500 p-6 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10"></div>
              <div className="flex items-center gap-3 relative z-10">
                <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg tracking-tight">AI Project Manager</h3>
                  <p className="text-rose-100 text-xs font-semibold uppercase tracking-wider">Proactive Intervention</p>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 md:p-8">
              {!accepted ? (
                <>
                  <div className="flex items-start gap-4 mb-6">
                    <div className="mt-1 bg-rose-100 text-rose-600 p-2 rounded-full shrink-0">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-slate-800 font-medium text-lg leading-snug mb-2">
                        I noticed you&apos;re currently 30% behind schedule.
                      </p>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        I&apos;ve rebuilt your schedule. We must amputate non-essential tasks to guarantee deadline success. Instead of failing, I have recalculated your optimal path.
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 mb-8">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Proposed Negotiation</h4>
                    
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm font-medium text-slate-700">
                        <Clock className="w-4 h-4 text-violet-500" />
                        <span>Can you work <strong>1 extra hour</strong> tomorrow night?</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm font-medium text-slate-700">
                        <CalendarDays className="w-4 h-4 text-violet-500" />
                        <span>I will move your Gym session to Saturday morning.</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button 
                      onClick={handleAccept}
                      className="flex-1 bg-violet-600 hover:bg-violet-500 text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-md shadow-violet-600/20 flex items-center justify-center gap-2"
                    >
                      Apply New Plan <ArrowRight className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={onClose}
                      className="flex-1 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold py-3.5 px-4 rounded-xl transition-all"
                    >
                      Deny & Risk It
                    </button>
                  </div>
                </>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  className="py-10 text-center"
                >
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Schedule Rebuilt</h3>
                  <p className="text-slate-500 font-medium text-sm">Your timeline has been protected.</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
