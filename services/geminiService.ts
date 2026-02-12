import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { RESUME_CONTEXT } from "../constants";

let ai: GoogleGenAI | null = null;

const getAIInstance = (): GoogleGenAI => {
  if (!ai) {
    // In a real app, you might want to handle the case where API_KEY is missing more gracefully
    if (!process.env.API_KEY) {
      console.warn("API_KEY is not defined in the environment.");
    }
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }
  return ai;
};

export const chatWithPortfolioBot = async (userMessage: string): Promise<string> => {
  try {
    const aiInstance = getAIInstance();
    // Using flash model for quick chat responses
    const model = 'gemini-3-flash-preview'; 
    
    const response: GenerateContentResponse = await aiInstance.models.generateContent({
      model: model,
      contents: userMessage,
      config: {
        systemInstruction: `You are an AI assistant for a Full-Stack Developer student's portfolio website. 
        Your goal is to answer questions about the student's skills, projects, and background.
        
        Here is the context about the student:
        ${RESUME_CONTEXT}
        
        Rules:
        1. Be professional, enthusiastic, and concise.
        2. If asked about contact info, refer them to the Contact section.
        3. If asked about specific technologies, highlight the ones listed in the skills.
        4. Keep answers under 100 words.
        5. Act as an advocate for the student to help them get an internship.`,
      },
    });

    return response.text || "I'm sorry, I couldn't generate a response at the moment.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I am currently experiencing high traffic. Please try again later.";
  }
};
