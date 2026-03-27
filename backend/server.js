const express = require("express");
const cors = require("cors");
const { Ollama } = require("ollama");

const app = express();
const PORT = 5002;

app.use(cors());
app.use(express.json());

const client = new Ollama({ host: "http://localhost:11434" });

app.post("/api/interview-stream", async (req, res) => {
  const { question } = req.body;

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Transfer-Encoding", "chunked");

  try {
    const stream = await client.chat({
      model: "mistral",
      messages: [
        { role: "system", content: "You are a job candidate in a professional interview. Give concise, confident answers." },
        { role: "user", content: question }
      ],
      stream: true
    });

    for await (const part of stream) {
      if (part.message?.content) {
        res.write(part.message.content);
      }
    }

    res.end();
  } catch (err) {
    console.error(err);
    res.write("ERROR: " + err.message);
    res.end();
  }
});

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
