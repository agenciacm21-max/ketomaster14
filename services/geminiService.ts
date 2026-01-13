
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, KetoResponse } from "../types";

export const generateKetoMenu = async (profile: UserProfile): Promise<KetoResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Crie um plano alimentar cetogênico personalizado de 14 dias para um usuário com as seguintes características:
    - Gênero: ${profile.gender}
    - Idade: ${profile.age} anos
    - Peso: ${profile.weight} kg
    - Altura: ${profile.height} cm
    - Nível de Atividade: ${profile.activityLevel}
    - Objetivo: ${profile.goal}
    - Restrições Alimentares: ${profile.dietaryRestrictions.join(", ") || "Nenhuma"}
    - Alimentos que não gosta: ${profile.dislikedFoods || "Nenhum"}
    - Frequência de refeições: ${profile.mealFrequency} refeições por dia.

    O plano deve ser estritamente cetogênico (baixo carboidrato, alto teor de gordura).
    Para cada um dos 14 dias, forneça as refeições com nome, descrição curta, calorias e macros (proteína, gordura, carboidratos líquidos).
    Inclua também uma lista de compras consolidada e recomendações gerais de hidratação e eletrólitos.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          menu: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.NUMBER },
                meals: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      type: { type: Type.STRING, description: "Ex: Café da manhã, Almoço, Jantar, Lanche" },
                      name: { type: Type.STRING },
                      description: { type: Type.STRING },
                      calories: { type: Type.NUMBER },
                      macros: {
                        type: Type.OBJECT,
                        properties: {
                          protein: { type: Type.NUMBER },
                          fat: { type: Type.NUMBER },
                          carbs: { type: Type.NUMBER }
                        },
                        required: ["protein", "fat", "carbs"]
                      }
                    },
                    required: ["type", "name", "description", "calories", "macros"]
                  }
                }
              },
              required: ["day", "meals"]
            }
          },
          shoppingList: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          recommendations: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["menu", "shoppingList", "recommendations"]
      }
    }
  });

  return JSON.parse(response.text);
};
