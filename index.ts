import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// 1. First turn
const interaction1 = await ai.interactions.create({
  model: "gemini-3-flash-preview",
  input: "What are the three most used JavaScript frameworks?",
  system_instruction: "My Name is Fabio",
});
//console.log(`Model: ${interaction1.outputs[interaction1.outputs.length - 1].text}`);

// 2. Second turn (passing previous_interaction_id)
const interaction2 = await ai.interactions.create({
  model: "gemini-3-flash-preview",
  input: "List pros of the first item if compared to the others in 100 words?",
  previous_interaction_id: interaction1.id,
});

const output = interaction2.outputs?.find((o) => o.type === "text");
console.log(output?.text);