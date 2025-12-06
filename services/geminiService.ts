import { GoogleGenAI } from "@google/genai";

export const generateRomanticPoem = async (guestName: string): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.warn("API Key not found, returning fallback message.");
      return `芍药含烟染香浓，\n牡丹倾城映花红。\n愿与糖糖共此夕，\n风月无边入梦中。`;
    }

    const ai = new GoogleGenAI({ apiKey: apiKey });
    
    // Updated prompt for Classical Chinese (Gu Feng) style with specific flower imagery
    const prompt = `
      Write a 4-line Classical Chinese poem (古风/Gu Feng style) for a dinner invitation for a girl named "${guestName}" (or 糖糖).
      
      MANDATORY REQUIREMENTS:
      1. Must explicitly include imagery of "Peony" (牡丹) and "Chinese Peony" (芍药) as they are the gifts prepared for her.
      2. The tone must be elegant, poetic, and implicit (含蓄), avoiding cheesy or vulgar modern romance phrases.
      3. It should feel like an ancient invitation to a banquet among flowers.
      
      Output ONLY the poem text, no explanations.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error generating poem:", error);
    return `芍药赠君意未休，\n牡丹国色点妆楼。\n今宵备下青梅酒，\n候月听风共白头。`;
  }
};