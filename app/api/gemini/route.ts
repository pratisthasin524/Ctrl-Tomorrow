import { NextResponse } from 'next/server';
import { geminiPro, geminiFlash } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const { mode, prompt, history } = await req.json();
    const model = mode === 'chat' ? geminiFlash : geminiPro;

    

    const chat = model.startChat({
      history: history.map((m: { role: string; content: string }) => ({
        role: m.role === 'ai' ? 'model' : 'user',
        parts: [{ text: m.content }]
      })),
    });

    const result = await chat.sendMessage(prompt);
    const response = await result.response;
    
    return NextResponse.json({ content: response.text() });
  } catch (error: unknown) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}