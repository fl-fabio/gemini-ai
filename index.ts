import { GoogleGenAI, Type } from "@google/genai";

const schema = {
  description: "A list of features with title and description",
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      title: {
        type: Type.STRING,
        description: "The title of the feature.",
      },
      shortDescription: {
        type: Type.STRING,
        description: "A short summary of the feature.",
      },
    },
    required: ["title", "shortDescription"],
  },
};

async function main() {

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY, 
  });

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: 'what is Gemini?',
    // add structured output
    // items with {title and shortDescription }
    config: {
      responseMimeType: "application/json",
      responseJsonSchema: schema,
    },
  })

  console.log(JSON.parse(response.text!));
}
main();