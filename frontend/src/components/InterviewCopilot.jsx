import React, { useState } from "react";

function InterviewCopilot() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const handleAsk = async () => {
    setAnswer("");
    try {
      const res = await fetch("/api/interview-stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });

      const reader = res.body.getReader();
      const decoder = new TextDecoder("utf-8");

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setAnswer((prev) => prev + chunk);
      }
    } catch (err) {
      setAnswer("Error streaming answer");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Interview Copilot (Manual)</h2>
      <div>
        <label>Question:</label>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          style={{ marginLeft: "10px", width: "300px" }}
        />
        <button onClick={handleAsk} style={{ marginLeft: "10px" }}>
          Ask
        </button>
      </div>
      <div style={{ marginTop: "20px", whiteSpace: "pre-wrap" }}>
        <strong>Copilot Answer:</strong>
        <p>{answer}</p>
      </div>
    </div>
  );
}

export default InterviewCopilot;
