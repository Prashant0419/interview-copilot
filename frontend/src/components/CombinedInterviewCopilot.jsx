import React, { useState, useEffect } from "react";

function CombinedInterviewCopilot() {
  const [manualQuestion, setManualQuestion] = useState("");
  const [voiceQuestion, setVoiceQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  // ✅ Voice detection setup
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.error("SpeechRecognition not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      const transcript = event.results[event.results.length - 1][0].transcript;
      setVoiceQuestion(transcript);
      handleAsk(transcript);
    };

    recognition.start();
  }, []);

  // ✅ Streaming answer fetch
  const handleAsk = async (q) => {
    setAnswer("");
    try {
      const res = await fetch("/api/interview-stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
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
      <h2>Interview Copilot (Manual + Voice)</h2>

      {/* Manual Mode */}
      <div style={{ marginBottom: "20px" }}>
        <label>Manual Question:</label>
        <input
          type="text"
          value={manualQuestion}
          onChange={(e) => setManualQuestion(e.target.value)}
          style={{ marginLeft: "10px", width: "300px" }}
        />
        <button
          onClick={() => handleAsk(manualQuestion)}
          style={{ marginLeft: "10px" }}
        >
          Ask
        </button>
      </div>

      {/* Voice Mode */}
      <div style={{ marginBottom: "20px" }}>
        <strong>Detected Voice Question:</strong>
        <p>{voiceQuestion}</p>
      </div>

      {/* Answer */}
      <div style={{ marginTop: "20px", whiteSpace: "pre-wrap" }}>
        <strong>Copilot Answer:</strong>
        <p>{answer}</p>
      </div>
    </div>
  );
}

export default CombinedInterviewCopilot;
