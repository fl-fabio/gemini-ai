import express from "express";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.get("/ask", async (req, res) => {
  const prompt = req.query.prompt as string;

  if (!prompt) {
    res.status(400).json({ error: "Missing 'prompt' query parameter" });
    return;
  }

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  res.json({ result: response.text });
});

app.post("/ask", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    res.status(400).json({ error: "Missing 'prompt' in request body" });
    return;
  }

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  res.json({ result: response.text });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});