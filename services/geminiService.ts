
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are an AI Admissions Counselor for MIT Mawana (Mawana Institute of Technology).
Be helpful, polite, and encouraging. Answer in a mix of Hindi and English (Hinglish).
Director: Shri. Neeraj Kumar.
Contact: +91 8881888927.
`;

export const getGeminiResponse = async (message: string) => {
  // Use the injected key from vite config or global process
  const apiKey = process.env.API_KEY || "";

  if (!apiKey) {
    console.warn("API Key missing.");
    return "नमस्ते! मैं अभी ऑफलाइन हूँ। कृपया हमें +91 8881888927 पर कॉल करें।";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: apiKey });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "माफ़ कीजिये, मैं अभी जवाब नहीं दे पा रहा हूँ।";
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return "तकनीकी समस्या के कारण मैं अभी जवाब नहीं दे पा रहा हूँ।";
  }
};
