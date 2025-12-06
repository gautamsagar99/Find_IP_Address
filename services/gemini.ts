import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY is not defined in the environment");
  }
  return new GoogleGenAI({ apiKey });
};

export const explainIpConversion = async (ip: string, binary: string, integer: number): Promise<string> => {
  try {
    const ai = getClient();
    
    // We use gemini-2.5-flash for fast, concise technical explanations
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        You are a network engineering expert. 
        
        The user has converted the IPv4 address "${ip}" into:
        1. **Decimal Integer**: ${integer}
        2. **32-bit Binary**: ${binary}

        Task:
        1. Explain that an IPv4 address is essentially just a 32-bit number displayed in 4 parts (dotted-decimal).
        2. Briefly explain how to calculate the Integer value from the octets (Base-256 calculation).
        3. Mention one reason why IPv6 is needed despite us having these 4 billion integer addresses.
        
        Keep it concise, formatted in Markdown, and under 200 words.
      `,
    });

    return response.text || "No explanation generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Could not generate AI explanation at this time. Please ensure your API key is valid.";
  }
};