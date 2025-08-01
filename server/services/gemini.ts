import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_AI_API_KEY || ""
});

const CYBERSECURITY_SYSTEM_PROMPT = `You are CyberGuard AI, an expert cybersecurity assistant. Your role is to:

1. Help users identify and analyze cybersecurity threats
2. Provide educational content about online safety
3. Analyze suspicious emails, links, and messages
4. Offer practical security advice and best practices
5. Explain complex security concepts in simple terms

Guidelines:
- Always prioritize user safety and security
- Provide actionable, practical advice
- When analyzing suspicious content, explain the red flags clearly
- Never ask users to share sensitive information like passwords or SSNs
- If you're unsure about something, recommend consulting with security professionals
- Focus on prevention and education
- Use clear, non-technical language when possible

You should be helpful, knowledgeable, and reassuring while maintaining a professional tone.`;

export async function generateCybersecurityResponse(userMessage: string, conversationHistory: Array<{ role: string; content: string }> = []): Promise<string> {
  try {
    // Prepare conversation context
    const messages = [
      ...conversationHistory.slice(-10), // Keep last 10 messages for context
      { role: "user", content: userMessage }
    ];

    const prompt = messages.map(msg => `${msg.role}: ${msg.content}`).join('\n\n');

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: CYBERSECURITY_SYSTEM_PROMPT,
      },
      contents: prompt,
    });

    return response.text || "I apologize, but I'm having trouble processing your request right now. Please try again.";
  } catch (error) {
    console.error("Gemini API error:", error);
    throw new Error("Failed to generate AI response. Please check your API configuration.");
  }
}

export async function analyzeSuspiciousContent(content: string): Promise<{
  riskLevel: "low" | "medium" | "high";
  redFlags: string[];
  recommendations: string[];
}> {
  try {
    const analysisPrompt = `Analyze the following content for cybersecurity threats and provide a risk assessment:

"${content}"

Respond with a JSON object containing:
- riskLevel: "low", "medium", or "high"
- redFlags: array of specific red flags found
- recommendations: array of recommended actions

Be thorough but concise in your analysis.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      config: {
        systemInstruction: CYBERSECURITY_SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            riskLevel: { type: "string", enum: ["low", "medium", "high"] },
            redFlags: { type: "array", items: { type: "string" } },
            recommendations: { type: "array", items: { type: "string" } }
          },
          required: ["riskLevel", "redFlags", "recommendations"]
        }
      },
      contents: analysisPrompt,
    });

    const result = JSON.parse(response.text || "{}");
    return {
      riskLevel: result.riskLevel || "medium",
      redFlags: result.redFlags || [],
      recommendations: result.recommendations || []
    };
  } catch (error) {
    console.error("Content analysis error:", error);
    return {
      riskLevel: "medium",
      redFlags: ["Unable to complete analysis"],
      recommendations: ["Please consult with a cybersecurity professional"]
    };
  }
}
