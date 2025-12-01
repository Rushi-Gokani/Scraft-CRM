import { GoogleGenAI, Type } from "@google/genai";
import { KPI, SalesData, AiInsightResponse } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCrmInsights = async (kpis: KPI[], recentSales: SalesData[]): Promise<AiInsightResponse> => {
  try {
    const prompt = `
      Analyze the following CRM data and provide a brief executive summary and 3 actionable strategic items.
      
      KPIs: ${JSON.stringify(kpis)}
      Recent Sales Trend: ${JSON.stringify(recentSales.slice(-3))}

      Focus on revenue trends and lead conversion. Keep the tone professional and executive.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            actionItems: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AiInsightResponse;
    }
    
    throw new Error("No response text generated");
  } catch (error) {
    console.error("Error generating CRM insights:", error);
    return {
      summary: "Unable to generate AI insights at this time. Please check your API configuration.",
      actionItems: ["Check network connection", "Verify API Key", "Retry later"]
    };
  }
};