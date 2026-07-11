import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY, 
});

// First Turn
const interaction1 = await ai.interactions.create({
  model: "gemini-3-flash-preview",
  input: "What are the three most used JavaScript frameworks?",
  system_instruction: "My Name is Fabio",
});

const output = interaction1.outputs?.find((o) => o.type === "text");
console.log(output?.text);