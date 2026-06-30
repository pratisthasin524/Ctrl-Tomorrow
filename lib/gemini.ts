import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);

export const geminiPro = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
export const geminiFlash = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export const parseAgentResponse = (text: string) => {
  try {
    return JSON.parse(text.replace(/```json|```/g, "").trim());
  } catch {
    throw new Error("Failed to parse Agent JSON response");
  }
};