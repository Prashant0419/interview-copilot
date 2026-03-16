const express = require("express");
const cors = require("cors");
const { Ollama } = require("ollama");

const app = express();
const PORT = 5002;

app.use(cors());
app.use(express.json());

const client = new Ollama({ host: "http://localhost:11434" });

// Streaming Interview Assistant
app.get("/api/interview-stream", async (req, res) => {
  const question = req.query.q || "Tell me about yourself";

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  try {
    const stream = await client.chat({
      model: "mistral", // ✅ lightweight model
      messages: [
        { role: "system", content: "You are a job candidate in a professional interview. Give concise, confident answers." },
        { role: "user", content: question }
      ],
      stream: true
    });

    for await (const part of stream) {
      if (part.message?.content) {
        res.write(`data: ${part.message.content}\n\n`);
      }
    }

    res.end();
  } catch (err) {
    console.error(err);
    res.write(`data: ERROR: ${err.message}\n\n`);
    res.end();
  }
});

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});

