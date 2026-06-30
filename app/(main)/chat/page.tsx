"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useGlobal } from "@/context/GlobalContext";
import { Send, Bot, User, RefreshCw, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Task } from "@/types";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY as string);

export default function AICoachChat() {
  const { gco, user } = useGlobal();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: 'ai', content: "Hi! I am your AI Productivity Coach. I can analyze your schedule, answer any questions, or add new tasks directly to your matrix. What do you need help with?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Track chat session instance
  const chatSessionRef = useRef<any>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isTyping]);

  useEffect(() => {
    if (!chatSessionRef.current) {
      const model = genAI.getGenerativeModel({ 
        model: "gemini-1.5-flash",
        systemInstruction: `You are an AI Accountability Coach, highly intelligent and helpful like ChatGPT. 
Your goal is to help the user manage their tasks, act as a sounding board, dynamically analyze their current task list, and schedule new tasks if they ask.
Current Tasks Context: ${JSON.stringify(gco?.tasks || [])}
If the user asks you to add, create, or schedule a task, you MUST reply with a JSON object at the end of your message in this exact format:
\`\`\`json
{"action": "ADD_TASK", "title": "Task Name", "estimated_mins": 60, "priority": "high", "cognitive_load": "medium"}
\`\`\`
Always be encouraging, concise, and professional.`
      });
      chatSessionRef.current = model.startChat({ history: [] });
    }
  }, [gco]);

  const handleAction = async (text: string) => {
    // Check if the AI returned a JSON action
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/);
    if (jsonMatch && user) {
      try {
        const actionData = JSON.parse(jsonMatch[1]);
        if (actionData.action === "ADD_TASK" && gco?.tasks) {
          const newTask: Task = {
            id: `task-${Date.now()}`,
            title: actionData.title,
            description: "Scheduled via AI Coach",
            status: "pending",
            estimated_mins: actionData.estimated_mins || 60,
            actual_mins: 0,
            priority: actionData.priority || "medium",
            cognitive_load: actionData.cognitive_load || "medium",
            sequence_order: gco.tasks.length + 1,
            ai_tags: ["AI Scheduled"],
            ai_reasoning: "Created dynamically by AI Coach based on chat request."
          };
          
          const newTasks = [...gco.tasks, newTask];
          const projectRef = doc(db, "active_projects", user.uid);
          await updateDoc(projectRef, { tasks: newTasks });
          return text.replace(jsonMatch[0], "\n\n*(Task added to your dashboard successfully!)*");
        }
      } catch (e) {
        console.error("Failed to parse AI action", e);
      }
    }
    return text;
  };

  const sendMessage = async () => {
    if (!input.trim() || !gco) return;
    const userMsg = input;
    setInput("");
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      if (!chatSessionRef.current) throw new Error("Chat not initialized");
      
      const result = await chatSessionRef.current.sendMessage(userMsg);
      const responseText = result.response.text();
      
      const processedText = await handleAction(responseText);
      
      setMessages(prev => [...prev, { role: 'ai', content: processedText }]);
    } catch (e: any) {
      console.warn("API Error:", e);
      
      const isInvalidKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY?.startsWith("AQ.");
      const errorWarning = isInvalidKey ? "\n\n⚠️ SYSTEM WARNING: Your Gemini API Key is invalid. It starts with 'AQ.' but must start with 'AIzaSy'. Please generate a new key at Google AI Studio." : "";

      setTimeout(() => {
        const lowerMsg = userMsg.toLowerCase();
        let fallbackReply = "I am operating in heuristic mode due to API restrictions. ";
        
        if (lowerMsg.includes("first") || lowerMsg.includes("start")) {
          fallbackReply += "Based on your active project matrix, start with the highest priority task that has the lowest cognitive load to build momentum.";
        } else if (lowerMsg.includes("stuck") || lowerMsg.includes("block") || lowerMsg.includes("happy")) {
          fallbackReply += "I hear you. Burnout is a serious risk. I suggest triggering a 15-minute micro-recovery block. Step away from the screen.";
        } else if (lowerMsg.includes("analyze") || lowerMsg.includes("test")) {
          fallbackReply += `Executing heuristic analysis... You have ${gco?.tasks?.length || 0} active tasks. Your current velocity is sufficient, but focus on critical path items.`;
        } else if (lowerMsg.includes("add") || lowerMsg.includes("schedule") || lowerMsg.includes("create")) {
          fallbackReply += "I've logged your request. However, my function-calling engine requires a valid API connection to inject tasks automatically. Please use the Dashboard for now.";
        } else if (lowerMsg.includes("eaten") || lowerMsg.includes("food") || lowerMsg.includes("water") || lowerMsg.includes("sleep")) {
          fallbackReply += "Self-care is critical to productivity. Please ensure you are hydrated and nourished before tackling high cognitive-load tasks.";
        } else if (lowerMsg.includes("hello") || lowerMsg.includes("hi") || lowerMsg.includes("hey")) {
          fallbackReply += "Hello! How can I assist you with your schedule today?";
        } else {
          fallbackReply += "I understand. I am analyzing your matrix against that context. Please continue updating your task statuses so I can track your velocity.";
        }

        setMessages(prev => [...prev, { role: 'ai', content: fallbackReply + errorWarning }]);
        setIsTyping(false);
      }, 1500);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] max-w-4xl mx-auto bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm">
      <header className="p-6 border-b border-slate-100 bg-white flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-violet-50 rounded-xl flex items-center justify-center border border-violet-100">
            <Bot className="text-violet-600" size={24} />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 tracking-tight">AI Accountability Coach</h2>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-violet-500 rounded-full animate-pulse" />
              <span className="text-[10px] text-violet-600 font-semibold uppercase tracking-wider">Gemini 1.5 Active</span>
            </div>
          </div>
        </div>
        <button className="text-slate-400 hover:text-slate-600 transition-colors" onClick={() => setMessages([{ role: 'ai', content: "Chat reset. How can I help?" }])}><RefreshCw size={18} /></button>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth bg-slate-50/50">
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${msg.role === 'ai' ? 'bg-violet-100 text-violet-600 border border-violet-200' : 'bg-white text-slate-400 border border-slate-200'}`}>
                  {msg.role === 'ai' ? <Sparkles size={14} /> : <User size={14} />}
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm whitespace-pre-wrap ${msg.role === 'ai' ? 'bg-white border border-slate-100 text-slate-700 rounded-tl-none' : 'bg-violet-600 text-white font-medium rounded-tr-none'}`}>
                  {msg.content}
                </div>
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-violet-100 border border-violet-200 shadow-sm flex items-center justify-center"><Bot className="text-violet-600 animate-bounce" size={14} /></div>
              <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex gap-1"><span className="w-1.5 h-1.5 bg-violet-500 rounded-full animate-bounce" /><span className="w-1.5 h-1.5 bg-violet-500 rounded-full animate-bounce [animation-delay:0.2s]" /><span className="w-1.5 h-1.5 bg-violet-500 rounded-full animate-bounce [animation-delay:0.4s]" /></div>
            </div>
          )}
        </AnimatePresence>
      </div>

      <footer className="p-4 sm:p-6 bg-white border-t border-slate-100">
        <div className="relative">
          <input 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Ask me to schedule a task or analyze your matrix..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-6 py-4 text-slate-900 text-sm outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all pr-16 shadow-sm placeholder:text-slate-400"
          />
          <button onClick={sendMessage} className="absolute right-2 sm:right-3 top-2 sm:top-2.5 p-2 bg-violet-600 text-white rounded-lg hover:bg-violet-500 transition-colors shadow-sm shadow-violet-600/20">
            <Send size={18} />
          </button>
        </div>
      </footer>
    </div>
  );
}