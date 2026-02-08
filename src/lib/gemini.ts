import { GoogleGenAI } from "@google/genai";
import { Project } from "./store";

// Initialize Gemini
// Initialize Gemini
// NOTE: In production, API calls should be proxied through a backend to hide the key.
const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are an expert Ad Creative Director for "AI Business Ads".
Your goal is to generate high-converting ad assets based on user business info.
You must output VALID JSON only. No markdown formatting.
`;

export const generateAdPack = async (project: Project) => {
  const { businessInfo, industry, tone, platform, duration } = project;

  const prompt = `
    Generate a complete Ad Pack for the following business:
    
    Business Name: ${businessInfo.name}
    Industry: ${industry}
    Location: ${businessInfo.location}
    Offer/Product: ${businessInfo.offer}
    Target Audience: ${businessInfo.audience}
    Website: ${businessInfo.website}
    Additional Context: ${businessInfo.desc}
    
    Settings:
    Platform: ${platform}
    Duration: ${duration}
    Tone: ${tone}
    
    Output a JSON object with exactly these 3 keys:
    1. "ad_copy": {
       "hook": "string (max 12 words)",
       "primary_text_variants": ["string", "string"],
       "headline_variants": ["string", "string", "string"],
       "cta_variants": ["string", "string", "string"],
       "captions_variants": ["string", "string", "string"],
       "hashtags": ["string", "string", "string"... (10 total)]
    }
    
    2. "nano_banana_prompt_json": {
        "subject": "string",
        "action": "string",
        "environment": "string",
        "visual_style": "string (photorealistic, cinematic, etc)",
        "lighting": "string",
        "color_palette": "string",
        "aspect_ratio": "9:16",
        "resolution": "1080x1920",
        "negative_prompt": "text, watermark, blurry, deformed",
        "metadata": "string (short description)"
    }
    
    3. "vo3_prompt": {
        "subject_character": "string",
        "action": "string",
        "environment": "string",
        "visual_style": "string",
        "camera_movement": "string",
        "lighting_atmosphere": "string",
        "sound_music": "string",
        "dialogue_voice": "None"
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        systemInstruction: SYSTEM_INSTRUCTION
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    // Clean markdown code blocks if present
    const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();

    return JSON.parse(cleanText);
  } catch (error) {
    console.error("AI Generation Failed:", error);
    throw error;
  }
};