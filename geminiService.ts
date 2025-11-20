import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey: API_KEY });

export interface VerificationResult {
  verified: boolean;
  reason: string;
  confidence: number;
}

export const verifyScreenshot = async (base64Image: string, taskDescription: string, platform: string): Promise<VerificationResult> => {
  if (!API_KEY) {
    return new Promise((resolve) =>
      setTimeout(() => resolve({ verified: true, reason: "Mock verified (No API Key)", confidence: 0.99 }), 2000)
    );
  }
  try {
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg);base64,/, '');
    const prompt = `Analyze if this screenshot proves the user completed: ${taskDescription} on ${platform}. Return JSON with verified (boolean).`;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          { inlineData: { mimeType: "image/jpeg", data: cleanBase64 } },
          { text: prompt },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                verified: { type: Type.BOOLEAN },
                reason: { type: Type.STRING },
                confidence: { type: Type.NUMBER }
            }
        }
      },
    });
    return JSON.parse(response.text || '{}') as VerificationResult;
  } catch (error) {
    return { verified: false, reason: "Error", confidence: 0 };
  }
};

export const generateEngagementAdvice = async (platform: string, goal: string): Promise<string> => {
    if (!API_KEY) return "Consistency is key.";
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Give one short tip for ${platform} creator with goal ${goal}. Max 20 words.`,
        });
        return response.text || "Consistency is key.";
    } catch (e) { return "Engage daily."; }
}