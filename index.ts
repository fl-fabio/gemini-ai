import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const contents = [
    { text: "Draw a futuristic landscape and write a brief description of the atmosphere in the image" },
  ];


  console.log('generating image...wait few seconds')

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-image-preview",
    contents,
    config: {
      imageConfig: {
        aspectRatio: "1:1",
        imageSize: "1K",
      },
    }
  });


  const parts = response.candidates?.[0]?.content?.parts ?? [];
  for (const part of parts) {
    if (part.text) {
      console.log(part.text);
    } else if (part.inlineData?.data) {
      const buffer = Buffer.from(part.inlineData.data, "base64");
      fs.writeFileSync("gemini-image-futuristic.png", buffer);
      console.log("Image saved as gemini-nano-image.png");
    }
  }
}

main();