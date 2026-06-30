"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Calendar, BellRing, Save, Loader2, CheckCircle2 } from "lucide-react";
import { useGlobal } from "@/context/GlobalContext";
import { updateProfile } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function SettingsModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { user } = useGlobal();
  const [name, setName] = useState("");
  const [calendarSync, setCalendarSync] = useState(false);
  const [smartAlarms, setSmartAlarms] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user?.displayName) {
      setName(user.displayName);
    }
  }, [user]);

  const handleSave = async () => {
    if (!auth.currentUser) return;
    setSaving(true);
    try {
      await updateProfile(auth.currentUser, { displayName: name });
      setSaved(true);
      setTimeout(() => {
        setSaved(false);
        onClose();
        window.location.reload(); // Refresh to update GlobalContext name everywhere
      }, 1500);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const glassClass = "bg-white/80 backdrop-blur-xl border border-white shadow-[0_20px_60px_rgb(0,0,0,0.1)]";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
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
            className={`${glassClass} w-full max-w-md rounded-3xl overflow-hidden relative z-10`}
          >
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-900">AI Preferences</h2>
              <button onClick={onClose} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Name Input */}
              <div>
                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">
                  <User className="w-4 h-4 text-violet-500" />
                  Your Name
                </label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name..."
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
                />
                <p className="text-xs text-slate-500 mt-2 font-medium">The AI needs your name to personalize your Daily Stand-up.</p>
              </div>

              {/* Integrations */}
              <div>
                <label className="text-sm font-bold text-slate-700 mb-3 uppercase tracking-wider block">
                  Agent Integrations
                </label>
                
                <div className="space-y-3">
                  {/* Calendar Sync Toggle */}
                  <div className="flex items-center justify-between bg-white border border-slate-100 p-4 rounded-xl shadow-sm cursor-pointer hover:border-violet-200 transition-colors" onClick={() => setCalendarSync(!calendarSync)}>
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${calendarSync ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'}`}>
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">Google Calendar</p>
                        <p className="text-xs text-slate-500 font-medium mt-0.5">Allow AI to resolve scheduling conflicts</p>
                      </div>
                    </div>
                    <div className={`w-12 h-6 rounded-full transition-colors flex items-center px-1 ${calendarSync ? 'bg-blue-500 justify-end' : 'bg-slate-200 justify-start'}`}>
                      <motion.div layout className="w-4 h-4 bg-white rounded-full shadow-sm" />
                    </div>
                  </div>

                  {/* Smart Alarms Toggle */}
                  <div className="flex items-center justify-between bg-white border border-slate-100 p-4 rounded-xl shadow-sm cursor-pointer hover:border-violet-200 transition-colors" onClick={() => setSmartAlarms(!smartAlarms)}>
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${smartAlarms ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-400'}`}>
                        <BellRing className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">AI Smart Alarms</p>
                        <p className="text-xs text-slate-500 font-medium mt-0.5">Dynamic alerts based on task risk</p>
                      </div>
                    </div>
                    <div className={`w-12 h-6 rounded-full transition-colors flex items-center px-1 ${smartAlarms ? 'bg-amber-500 justify-end' : 'bg-slate-200 justify-start'}`}>
                      <motion.div layout className="w-4 h-4 bg-white rounded-full shadow-sm" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Save Button */}
              <button 
                onClick={handleSave}
                disabled={saving || saved || !name}
                className="w-full bg-violet-600 text-white font-bold py-3.5 rounded-xl transition-all shadow-md shadow-violet-600/20 flex items-center justify-center gap-2 hover:bg-violet-500 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {saving ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Saving...</>
                ) : saved ? (
                  <><CheckCircle2 className="w-5 h-5 text-emerald-300" /> Preferences Saved</>
                ) : (
                  <><Save className="w-5 h-5" /> Save Preferences</>
                )}
              </button>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
