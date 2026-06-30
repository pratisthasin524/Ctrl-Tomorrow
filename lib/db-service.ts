import { db } from "./firebase";
import { 
  doc, 
  updateDoc, 
  setDoc, 
  getDoc, 
  collection, 
  addDoc, 
  serverTimestamp, 
  increment 
} from "firebase/firestore";
import { GCO, Task } from "@/types";

export const dbService = {
  /**
   * Updates a specific task's status and logs the time delta
   */
  async updateTaskStatus(userId: string, taskId: string, status: Task['status'], actualMins: number = 0) {
    const projectRef = doc(db, "active_projects", userId);
    const projectSnap = await getDoc(projectRef);
    
    if (projectSnap.exists()) {
      const tasks = projectSnap.data().tasks.map((t: Task) => 
        t.id === taskId ? { ...t, status, actual_mins: actualMins } : t
      );
      
      await updateDoc(projectRef, { 
        tasks,
        last_update: serverTimestamp()
      });
    }
  },

  /**
   * Transitions a project to 'rescue' status and archives the amputation list
   */
  async triggerRescueMode(userId: string, newTasks: Task[], amputatedIds: string[]) {
    const projectRef = doc(db, "active_projects", userId);
    await updateDoc(projectRef, {
      tasks: newTasks,
      status: "rescue",
      amputated_archive: amputatedIds,
      last_update: serverTimestamp()
    });
    
    // Log the rescue event to user behavioral stats
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, {
      "behavioral_stats.rescue_mode_frequency": increment(1)
    });
  },

  /**
   * Finalizes a project and moves it to the permanent archive
   */
  async archiveProject(userId: string, gco: GCO) {
    // 1. Add to archive
    await addDoc(collection(db, "project_archive"), {
      ...gco,
      owner_id: userId,
      completed_at: serverTimestamp()
    });

    // 2. Clear active project
    const projectRef = doc(db, "active_projects", userId);
    await setDoc(projectRef, { status: "idle" });
  }
};
