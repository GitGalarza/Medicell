
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateProductDescription = async (name: string, brand: string, specs: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Escribe una descripción de venta profesional y atractiva para un producto de tecnología llamado "${name}" de la marca "${brand}". 
      Especificaciones técnicas: ${specs}. 
      Debe sonar moderno, enfocado a usuarios de Ecuador y resaltar los beneficios. Limítate a 150 palabras.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini description error:", error);
    return null;
  }
};

export const analyzeProductImage = async (base64Image: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
        { text: "Identifica este celular o accesorio. Devuelve un objeto JSON con el nombre del modelo, marca sugerida y una breve descripción basada solo en lo que ves." }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            modelName: { type: Type.STRING },
            brand: { type: Type.STRING },
            description: { type: Type.STRING },
          },
          required: ["modelName", "brand", "description"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini vision error:", error);
    return null;
  }
};
