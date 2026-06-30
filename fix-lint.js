const fs = require('fs');
const path = require('path');

function replaceInFile(filePath, replacements) {
  let content = fs.readFileSync(filePath, 'utf8');
  for (const [search, replace] of replacements) {
    content = content.replace(search, replace);
  }
  fs.writeFileSync(filePath, content, 'utf8');
}

// 1. analytics/page.tsx
replaceInFile('app/(main)/analytics/page.tsx', [
  [/BarChart3, TrendingUp, Target, Activity, \n  History, BrainCircuit, AlertCircle, ChevronRight/, 'BarChart3, TrendingUp, Target, Activity, \n  History, BrainCircuit, AlertCircle'],
  [/} catch \(e\) {/g, '} catch {'],
  [/"{insight}"/g, '&quot;{insight}&quot;']
]);

// 2. chat/page.tsx
replaceInFile('app/(main)/chat/page.tsx', [
  [/import { Send, Bot, User, Zap, ShieldAlert, BrainCircuit, RotateCcw } from "lucide-react";/, 'import { Send, Bot, User, ShieldAlert, RotateCcw } from "lucide-react";'],
  [/} catch \(e\) {/g, '} catch {']
]);

// 3. dashboard/page.tsx
replaceInFile('app/(main)/dashboard/page.tsx', [
  [/import { Clock, CheckCircle2, Target, Zap, AlertTriangle, ArrowRight } from "lucide-react";/, 'import { Clock, CheckCircle2, Target, ArrowRight } from "lucide-react";'],
  [/"Never back down..."/g, '&quot;Never back down...&quot;']
]);

// 4. rescue/page.tsx
replaceInFile('app/(main)/rescue/page.tsx', [
  [/import { motion } from "framer-motion";\n/g, '']
]);

// 5. simulator/page.tsx
replaceInFile('app/(main)/simulator/page.tsx', [
  [/import { Dices, Clock, Moon, Zap, RotateCcw, Save } from "lucide-react";/, 'import { Dices, Clock, Moon, RotateCcw, Save } from "lucide-react";']
]);

// 6. api/calendar/route.ts
replaceInFile('app/api/calender/route.ts', [
  [/catch \(error: any\)/g, 'catch (error: unknown)']
]);

// 7. api/gemini/route.ts
replaceInFile('app/api/gemini/route.ts', [
  [/import { geminiPro, geminiFlash, parseAgentResponse } from "@\/lib\/gemini";/, 'import { geminiPro, geminiFlash } from "@/lib/gemini";'],
  [/let model = /, 'const model = '],
  [/const systemPrompt = `[\s\S]*?`;/, ''], // Remove unused systemPrompt
  [/\(m: any\)/g, '(m: { role: string; content: string })'],
  [/catch \(error: any\)/g, 'catch (error: unknown)']
]);

// 8. page.tsx
replaceInFile('app/page.tsx', [
  [/doesn't/g, 'doesn&apos;t']
]);

// 9. AuthLayout.tsx
replaceInFile('components/auth/AuthLayout.tsx', [
  [/import { Zap, ShieldAlert, BrainCircuit } from "lucide-react";/, 'import { Zap, BrainCircuit } from "lucide-react";']
]);

// 10. CalendarSync.tsx
replaceInFile('components/dashboard/CalendarSync.tsx', [
  [/import { Calendar, CheckCircle, RefreshCw, AlertCircle } from 'lucide-react';/, 'import { Calendar, CheckCircle, RefreshCw } from \'lucide-react\';'],
  [/import { motion } from 'framer-motion';\n/, '']
]);

// 11. FocusCard.tsx
replaceInFile('components/dashboard/FocusCard.tsx', [
  [/async \(e: any\)/g, 'async (e: React.FormEvent)'],
  [/Let's/g, 'Let&apos;s']
]);

// 12. AppShell.tsx
replaceInFile('components/shell/AppShell.tsx', [
  [/import { usePathname, useRouter } from "next\/navigation";/, 'import { useRouter } from "next/navigation";']
]);

// 13. Sidebar.tsx
replaceInFile('components/shell/Sidebar.tsx', [
  [/import { LayoutDashboard, MessageSquare, Dices, Activity, Settings, LogOut } from "lucide-react";/, 'import { LayoutDashboard, MessageSquare, Dices, Activity, LogOut } from "lucide-react";']
]);

// 14. auth-service.ts
replaceInFile('lib/auth-service.ts', [
  [/catch \(error: any\) {/g, 'catch (error: unknown) {']
]);

// 15. gemini.ts
replaceInFile('lib/gemini.ts', [
  [/} catch \(e\) {/g, '} catch {']
]);
