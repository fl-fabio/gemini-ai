import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const imagePath = "./assets/landscape.png";  // your source image
  const imageData = fs.readFileSync(imagePath);
  const base64Image = imageData.toString("base64");

  const contents = [
    { text: "Change the season to winter and add a spaceship in the sky that is destroying the world" },
    {
      inlineData: {
        mimeType: "image/png",
        data: base64Image,
      },
    },
  ];


  const response = await ai.models.generateContent({
    model: "gemini-3-pro-image-preview",
    contents,
  });

  const parts = response.candidates?.[0]?.content?.parts ?? [];

  console.log(parts);

  for (const part of parts) {
    if (part.text) {
      console.log(part.text);
    } else if (part.inlineData) {
      const imageData = part.inlineData.data;
      const buffer = Buffer.from(imageData!, "base64");
      fs.writeFileSync("new-world.png", buffer);
      console.log("Image saved as gemini-edited-image.png");
    }
  }
}

main();
