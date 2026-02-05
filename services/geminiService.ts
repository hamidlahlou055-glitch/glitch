
import { GoogleGenAI, Type } from "@google/genai";
import { PromptResult, HoroscopeResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateOptimizedPrompts = async (userInput: string): Promise<PromptResult> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Transform the following user intent into three distinct, high-quality prompt versions:
    
    USER INTENT: "${userInput}"
    
    1. SIMPLE: A direct, concise prompt for quick tasks.
    2. AI STUDIO: A structured prompt optimized for Google AI Studio using best practices (Context, Task, Constraints, Output Format).
    3. ADVANCED: A professional-grade system instruction or comprehensive prompt with detailed persona and logical steps.
    
    Include a brief "reasoning" for why these optimizations were made.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          simple: { type: Type.STRING },
          aiStudio: { type: Type.STRING },
          advanced: { type: Type.STRING },
          reasoning: { type: Type.STRING }
        },
        required: ['simple', 'aiStudio', 'advanced', 'reasoning']
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text);
};

export const analyzeHoroscope = async (signOrDate: string): Promise<HoroscopeResult> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user provided a birth date or a zodiac sign: "${signOrDate}". 
    
    TASKS:
    1. Identify the Zodiac Sign (e.g., Aries, Scorpio, etc.) based on the input.
    2. Provide a detailed astrological analysis in Arabic and English.
    3. Include personality traits, compatibility insights, career advice, and lucky elements.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          zodiacSign: { type: Type.STRING, description: 'The identified Zodiac Sign' },
          personality: { type: Type.STRING, description: 'Personality analysis' },
          compatibility: { type: Type.STRING, description: 'Compatibility with other signs' },
          career: { type: Type.STRING, description: 'Career and money outlook' },
          dailyOutlook: { type: Type.STRING, description: 'General spiritual outlook' },
          luckyElements: {
            type: Type.OBJECT,
            properties: {
              color: { type: Type.STRING },
              number: { type: Type.STRING },
              stone: { type: Type.STRING }
            },
            required: ['color', 'number', 'stone']
          }
        },
        required: ['zodiacSign', 'personality', 'compatibility', 'career', 'dailyOutlook', 'luckyElements']
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text);
};
