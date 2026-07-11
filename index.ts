import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const contents = [
    { text: "Create a cute chocolate rabbit that eat itself " },
  ];

  console.log('generating image...wait few seconds')

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-image-preview",
    contents,
  });

  const parts = response.candidates?.[0]?.content?.parts;
  console.log(parts);

  if (parts) {
    for (const part of parts) {
      if (part.text) {
        console.log(part.text);
      } else if (part.inlineData?.data) {
        const buffer = Buffer.from(part.inlineData.data, "base64");
        fs.writeFileSync("gemini-nano-image.png", buffer);
        console.log("Image saved as gemini-nano-image.png");
      }
    }
  }
}

main();