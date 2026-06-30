import { 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";

const googleProvider = new GoogleAuthProvider();

/**
 * Initializes a new user profile in Firestore if it doesn't exist.
 */
async function initializeUserProfile(uid: string, email: string | null, displayName: string | null) {
  const userRef = doc(db, "users", uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    await setDoc(userRef, {
      uid,
      email,
      displayName,
      createdAt: serverTimestamp(),
      settings: {
        agent_personality: "coach",
        notification_threshold: 0.4
      },
      behavioral_stats: {
        avg_velocity: 1.0,
        procrastination_index: 0,
        rescue_mode_frequency: 0
      }
    });

    // Initialize Demo Project
    const projectRef = doc(db, "active_projects", uid);
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 3); // 3 days from now
    
    await setDoc(projectRef, {
      project_id: "demo-project",
      project_name: "Ctrl+Tomorrow Onboarding Protocol",
      risk_score: 0.1,
      velocity: 1.0,
      deadline: futureDate,
      status: "normal",
      last_update: serverTimestamp(),
      tasks: [
        { id: "t1", title: "Review Failure Memory System", status: "pending", estimated_mins: 30, priority: "high" },
        { id: "t2", title: "Initialize First Rescue Simulation", status: "pending", estimated_mins: 45, priority: "critical" },
      ],
      failure_memory: {
        reason: "New Node Calibration",
        missedTasks: 0,
        timeLost: 0
      }
    });
  }
}

export const authService = {
  async signInWithGoogle() {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await initializeUserProfile(result.user.uid, result.user.email, result.user.displayName);
      return result.user;
    } catch (error: unknown) {
      throw new Error(error.message);
    }
  },

  async registerWithEmail(email: string, pass: string) {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, pass);
      await initializeUserProfile(result.user.uid, result.user.email, email.split('@')[0]);
      return result.user;
    } catch (error: unknown) {
      throw new Error(error.message);
    }
  },

  async loginWithEmail(email: string, pass: string) {
    try {
      const result = await signInWithEmailAndPassword(auth, email, pass);
      return result.user;
    } catch (error: unknown) {
      throw new Error(error.message);
    }
  },

  async logout() {
    await signOut(auth);
  }
};