import { GoogleGenAI } from "@google/genai";
async function main() {

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY, 
  });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "what is an apple?",
  });
  console.log(response.text);
}
main();