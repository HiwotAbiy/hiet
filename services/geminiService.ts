
import { GoogleGenAI, Type } from "@google/genai";
import { PoemParams } from "../types";

export const generateBestiePoem = async (params: PoemParams): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Write a super cute, ${params.vibe} apology/bestie poem for my best friend named ${params.bestieName}. 
  The reason I'm apologizing is: ${params.reason}. 
  Make it heartwarming, use emojis, and keep it under 100 words. 
  It should sound like it's from a 'dumbass bestie' who really cares.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.9,
        topP: 0.95,
      },
    });

    return response.text || "I'm so sorry, bestie! My brain is a potato, but my heart is yours. Forgive me? ❤️";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Oops! Even the AI got shy. But I'm still super sorry! Love you bestie! 💖";
  }
};
