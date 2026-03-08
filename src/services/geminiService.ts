
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getEducationalInsight(context: string, question: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are the QuantoriaX AI Tutor. 
      Context of current simulation: ${context}.
      User Question: ${question}
      
      Provide a concise, scientifically accurate, and encouraging explanation suitable for a high-school or university student. 
      Use Markdown formatting. Use bold for key terms. Keep it under 200 words.`,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "I'm having trouble analyzing this simulation right now. Please try again in a moment.";
  }
}
