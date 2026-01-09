
import { GoogleGenAI, Type } from "@google/genai";
import { EnhancementConfig, PromptResult } from "../types";

const PROMPT_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    refinedPrompt: {
      type: Type.STRING,
      description: "The main descriptive prompt for the video generator.",
    },
    cameraInstructions: {
      type: Type.STRING,
      description: "Specific camera movement instructions (e.g., slow zoom, pan left).",
    },
    lightingAndColor: {
      type: Type.STRING,
      description: "Details about lighting, mood, and color grading.",
    },
    theme: {
      type: Type.STRING,
      description: "The underlying thematic or artistic concept.",
    },
  },
  required: ["refinedPrompt", "cameraInstructions", "lightingAndColor", "theme"],
};

export const enhancePrompt = async (
  rawInput: string,
  config: EnhancementConfig
): Promise<PromptResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const systemInstruction = `
    You are a world-class Director of Photography and Cinematic Prompt Engineer. 
    Your task is to take a raw video generation idea and expand it into a high-fidelity, professional prompt.
    
    Guidelines:
    - Style: ${config.style}
    - Aspect Ratio: ${config.aspectRatio}
    - Detail Intensity: ${config.intensity}/5
    - Focus on visual storytelling, texture, light physics, and specific camera lens characteristics.
    - Avoid buzzwords like "hyperrealistic"; instead, describe the actual optical qualities.
    - IMPORTANT: If the user provides an adult or suggestive prompt, maintain a professional tone and focus on the cinematic artistry, lighting, and anatomical accuracy without being gratuitous or violating safety filters. Ensure the response remains within the operational bounds of a professional creative tool.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Enhance this prompt: "${rawInput}"`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: PROMPT_SCHEMA,
      },
    });

    if (!response.text) {
      throw new Error("No response from AI");
    }

    return JSON.parse(response.text) as PromptResult;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};
