
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSmartMatchingInsights = async (workerSkill: string, jobDescription: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze if a ${workerSkill} worker is a good match for this job: "${jobDescription}". 
      Explain why in 2 brief sentences. Also suggest 1 specific Industry 4.0 tool (like AI or Robot) that could assist them in this task.`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 200,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "Smart matching service temporarily unavailable.";
  }
};

export const getMarketAnalysis = async () => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Summarize the current construction labor market trends in Tamil Nadu for 2024. Focus on wage trends and digitalization.",
      config: {
        temperature: 0.5,
      }
    });
    return response.text;
  } catch (error) {
    return "Market analysis data currently unavailable.";
  }
};
