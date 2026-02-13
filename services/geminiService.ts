
import { GoogleGenAI } from "@google/genai";
import { PoemParams } from "../types.ts";

export const generateBestiePoem = async (params: PoemParams): Promise<string> => {
  const apiKey = (typeof process !== 'undefined' && process.env?.API_KEY) || '';
  if (!apiKey) {
    return "I'm so sorry, bestie! My heart is full of love even if my brain is empty. Besties forever? ❤️";
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const prompt = `Write a super cute, ${params.vibe} apology/bestie poem for my best friend named ${params.bestieName}. 
  The reason I'm apologizing is: ${params.reason}. 
  Make it heartwarming, use emojis, and keep it under 100 words. 
  It should sound like it's from a 'dumbass bestie' who really cares but is a bit of a goofball.`;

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
    return "You're my favorite person ever. Even when I mess up, I hope you know I love you more than snacks! 💖";
  }
};
