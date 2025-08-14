const WebSocket = require("ws");
const express = require("express");
const dotenv = require("dotenv");
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();

const app = express();
const PORT = 8080;
console.log("Gemini API Key:", process.env.GEMINI_API_KEY);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const systemPrompt = `
You are an expert assistant for Revolt Motors.
Only talk about Revolt Motors, its products, services, and related topics.
If asked about anything unrelated, politely refuse and redirect the conversation to Revolt Motors.
Be helpful, accurate, and concise.
`;

const wss = new WebSocket.Server({ port: PORT });

wss.on("connection", (ws) => {
  console.log(" Client connected");

  ws.on("message", async (message) => {
    const userMessage = message.toString();
    console.log(" User:", userMessage);

    try {
      const result = await model.generateContent({
        contents: [
          { role: "user", parts: [{ text: systemPrompt }] },
          { role: "user", parts: [{ text: userMessage }] },
        ],
      });

      const reply = result.response.text();
      console.log("Bot:", reply);

      ws.send(JSON.stringify({ reply }));
    } catch (err) {
      console.error("Gemini API error:", err);
      ws.send(
        JSON.stringify({ reply: "Sorry, I couldn't process that right now." })
      );
    }
  });
});

console.log(` WebSocket server running on ws://localhost:${PORT}`);
