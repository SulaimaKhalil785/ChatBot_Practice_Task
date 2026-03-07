require('dotenv').config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const { GoogleGenAI } = require("@google/genai");

const app = express();
const server = http.createServer(app);
const ai = new GoogleGenAI({ apiKey:  process.env.Gemini_Api_Key }); 

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("user-message", async (msg) => {
    // console.log("📨 Message aaya:", msg); // Terminal mein dikhega

    try {
      const response = await ai.models.generateContent({
        model: "gemini-1.5-flash-001",
        contents: msg,
      });

      const botReply = response.text;
    //   console.log("🤖 Gemini jawab:", botReply); // Terminal mein dikhega

      socket.emit("bot-message", botReply);

    } catch (error) {
      console.error("❌ Gemini Error:", error.message);
      socket.emit("bot-message", "Error: " + error.message);
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});
// Server start hone pe available models print karega
// async function listModels() {
//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models?key= process.env.Gemini_Api_Key`
//     );
//     const data = await response.json();
//     console.log("Full response:", JSON.stringify(data, null, 2)); // Poora response dekho
//   }
//   listModels();

server.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});