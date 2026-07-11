import { GoogleGenAI } from "@google/genai";
async function main() {

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY, 
  });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    //contents: "Tell me the latest political news in the world. Answer in italian and provide the date and the source for each news",
    contents: "Get Latest Courses from https://www.learnbydo.ing",
    config: {
      tools: [
        {
          //googleSearch: {},
          urlContext: {}
        },
      ],
    },
  });
  console.log(response.text);
}
main();