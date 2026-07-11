import { GoogleGenAI } from "@google/genai";
import * as readline from "node:readline";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(prompt: string): Promise<string> {
  return new Promise((resolve) => rl.question(prompt, resolve));
}

async function main() {
  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
  });

  console.log('Chat started! Type "exit" to quit.\n');

  while (true) {
    const userMessage = await ask("Ask: ");

    if (userMessage.toLowerCase() === "exit") {
      console.log("Bye!");
      rl.close();
      break;
    }

    const response = await chat.sendMessage({ message: userMessage });
    console.log(`\nGemini: ${response.text}\n`);
  }
}

main();
