import { Timestamp } from "firebase/firestore";

export type TaskStatus = "pending" | "in_progress" | "done" | "stuck";
export type Priority = "critical" | "high" | "medium" | "low";
export type CognitiveLoad = "high" | "medium" | "low";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  cognitive_load: CognitiveLoad;
  estimated_mins: number;
  actual_mins: number;
  sequence_order: number;
  ai_tags?: string[];
  ai_reasoning?: string;
}

export interface GCO {
  project_id: string;
  project_name: string;
  current_risk_score: number;
  velocity: number;
  deadline: Timestamp;
  status: "normal" | "warning" | "rescue";
  tasks: Task[];
  failure_memory: {
    reason: string;
    intervention_text: string;
    impact_probability: number;
  };
}