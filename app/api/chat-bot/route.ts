import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
async function main(prompt: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });
  return response;
}
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { prompt } = await body;
  const response = main(prompt);
  return new NextResponse(
    JSON.stringify({
      message: "Ai chatbot working",
      data: (await response).text,
    }),
    {
      status: 200,
    }
  );
}
