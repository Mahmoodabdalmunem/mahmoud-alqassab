
import { GoogleGenAI } from "@google/genai";
import { AttendanceRecord } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getAttendanceInsights(records: AttendanceRecord[]) {
  const prompt = `
    حلل بيانات حضور الموظف التالية وقدم ملخصاً ذكياً ومحفزاً باللغة العربية:
    ${JSON.stringify(records)}
    
    المطلوب:
    1. ملخص لساعات العمل الكلية.
    2. ملاحظات حول الالتزام بالوقت (تأخيرات أو غيابات).
    3. نصيحة لتحسين الإنتاجية أو التوازن بين العمل والحياة.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "عذراً، لا يمكن تحليل البيانات حالياً.";
  }
}
