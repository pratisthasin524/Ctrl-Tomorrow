import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY as string);

export async function POST(req: NextRequest) {
  try {
    const { base64Data, mimeType, fileName } = await req.json();

    if (!base64Data || !mimeType) {
      return NextResponse.json({ error: "Missing file data" }, { status: 400 });
    }

    // gemini-1.5-flash is extremely fast and multimodal
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `Analyze this document: ${fileName || "document"}. 
Extract EXACTLY 3 to 5 primary, highly actionable tasks required to complete the overall objective described in the document.
Return ONLY a valid JSON array of objects. Do NOT include markdown code blocks like \`\`\`json. 
Each object must exactly match this structure:
{
  "id": "String (unique hyphenated string like 'task-1')",
  "title": "String (Short, actionable title like 'Build Login Page')",
  "description": "String (Brief sub-description of the task)",
  "estimated_mins": Number (estimated time to complete in minutes, e.g., 60),
  "priority": "critical" | "high" | "medium" | "low",
  "cognitive_load": "high" | "medium" | "low"
}`;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64Data,
          mimeType: mimeType
        }
      }
    ]);

    const response = await result.response;
    let text = response.text();
    
    // Strip out markdown blocks if the LLM adds them
    text = text.replace(/```json/gi, "").replace(/```/g, "").trim();
    
    const tasks = JSON.parse(text);

    return NextResponse.json({ tasks });

  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error("Gemini API Error:", error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ error: "An unknown error occurred" }, { status: 500 });
  }
}
