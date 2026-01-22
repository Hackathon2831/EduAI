
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getCareerAdvice(prompt: string) {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: `You are an expert career counselor for final-year higher education students. 
      Provide detailed, actionable advice. Use Markdown formatting. 
      Focus on 2026 market trends, skills, and industry expectations.`,
    },
  });
  return response.text;
}

export async function analyzeResume(resumeText: string, targetRole: string) {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze this resume for the role of ${targetRole} in the year 2026: \n\n ${resumeText}`,
    config: {
      systemInstruction: `Critique the resume. Provide a "Readiness Score" out of 100. 
      List 3 strengths and 3 critical gaps. Suggest 2 specific projects to improve the resume for 2026.`,
    },
  });
  return response.text;
}

export async function getLiveDeadlines(query: string) {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Find the most recent 2025-2026 application deadlines and important dates for: ${query}`,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });
  
  const text = response.text;
  const links = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map(chunk => chunk.web) || [];
  
  return { text, links };
}

export async function generateCareerPath(field: string, goal: string) {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Generate a structured career roadmap for a student in ${field} aiming for ${goal}.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          milestones: {
            type: Type.ARRAY,
            items: { 
              type: Type.OBJECT, 
              properties: {
                phase: { type: Type.STRING },
                task: { type: Type.STRING },
                timeframe: { type: Type.STRING }
              },
              required: ["phase", "task", "timeframe"]
            }
          },
          skillsRequired: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          salaryRange: { type: Type.STRING }
        },
        required: ["title", "description", "milestones", "skillsRequired", "salaryRange"]
      }
    }
  });
  
  try {
    return JSON.parse(response.text.trim());
  } catch (e) {
    console.error("Failed to parse career path", e);
    return null;
  }
}
