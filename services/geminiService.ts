import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing from environment variables");
    throw new Error("API Key required");
  }
  return new GoogleGenAI({ apiKey });
};

export const getCoffeeRecommendation = async (mood: string): Promise<string> => {
  try {
    const ai = getAiClient();
    const prompt = `
      Ты опытный бариста в минималистичной кофейне "Noir & Brew". 
      Клиент сказал, что его настроение: "${mood}".
      Порекомендуй один конкретный кофейный напиток из нашего меню (или классики).
      Опиши его коротко, эстетично и вкусно (не более 30 слов).
      Не используй приветствия, просто название и описание.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Извините, бариста сейчас занят. Попробуйте наш классический эспрессо.";
  } catch (error) {
    console.error("Error getting recommendation:", error);
    return "Мы не смогли считать ваше настроение, но Капучино всегда хороший выбор.";
  }
};