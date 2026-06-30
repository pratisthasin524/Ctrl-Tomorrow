"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Zap, LayoutDashboard, MessageSquare, Dices, 
  BarChart3, BrainCircuit, Settings, FileText
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useGlobal } from "@/context/GlobalContext";
import SettingsModal from "./SettingsModal";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Doc Scanner", href: "/document-assistant", icon: FileText },
  { name: "Stand-up", href: "/standup", icon: Zap },
  { name: "Auto-Create", href: "/create", icon: BrainCircuit },
  { name: "AI Coach", href: "/chat", icon: MessageSquare },
  { name: "Simulator", href: "/simulator", icon: Dices },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { gco } = useGlobal();
  const isRescue = gco?.status === "rescue";
  const [showSettings, setShowSettings] = useState(false);

  return (
    <>
      <SettingsModal isOpen={showSettings} onClose={() => setShowSettings(false)} />
      
      <nav className="w-20 lg:w-64 flex flex-col bg-white border-r border-slate-100 shadow-sm z-10 relative">
        <div className="p-6 flex items-center gap-3">
          <div className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-md",
            isRescue ? "bg-rose-500 shadow-rose-500/20" : "bg-violet-600 shadow-violet-600/20"
          )}>
            <Zap className="fill-current w-5 h-5" />
          </div>
          <span className="hidden lg:block font-bold text-lg text-slate-900 tracking-tight">Ctrl+Tomorrow</span>
        </div>

        <div className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm",
                pathname === item.href 
                  ? (isRescue ? "bg-rose-50 text-rose-600 border border-rose-100" : "bg-violet-50 text-violet-700 border border-violet-100 shadow-sm")
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              )}
            >
              <item.icon className={cn("w-5 h-5 shrink-0", pathname === item.href ? "text-violet-600" : "text-slate-400")} />
              <span className="hidden lg:block">{item.name}</span>
            </Link>
          ))}
        </div>

        <div className="p-4 border-t border-slate-100 space-y-2 mt-auto">
          <button 
            onClick={() => setShowSettings(true)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm text-slate-500 hover:text-slate-800 hover:bg-slate-50"
          >
            <Settings className="w-5 h-5 shrink-0 text-slate-400" />
            <span className="hidden lg:block">Preferences</span>
          </button>
          
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 hidden lg:block">
            <div className="flex items-center gap-2 mb-2">
              <BrainCircuit className="w-4 h-4 text-violet-500" />
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">AI Memory Engine</span>
            </div>
            <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-violet-500 w-[72%]" />
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
