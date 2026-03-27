import React, { useState, useEffect } from "react";
import "./Overlay.css"; // glass-style CSS

function OverlayInterviewCopilot() {
  const [manualQuestion, setManualQuestion] = useState("");
  const [voiceQuestion, setVoiceQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [visible, setVisible] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);

  // ✅ Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === "Q") {
        setVisible((prev) => !prev); // toggle overlay
      }
      if (e.ctrlKey && e.shiftKey && e.key === "A") {
        setVoiceEnabled((prev) => !prev); // toggle voice mode
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // ✅ Voice detection
  useEffect(() => {
    if (!voiceEnabled) return;
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.error("SpeechRecognition not supported");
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
    return () => recognition.stop();
  }, [voiceEnabled]);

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

  if (!visible) return null;

  return (
    <>
      {/* Glass overlay layer */}
      <div className="overlay-glass"></div>

      {/* Copilot panel */}
      <div className="overlay-panel">
        <h2>Interview Copilot (Overlay)</h2>
        <p>🎤 Voice Mode: {voiceEnabled ? "ON" : "OFF"} (Ctrl+Shift+A)</p>

        {/* Manual Mode */}
        <div className="section">
          <label>Manual Question:</label>
          <input
            type="text"
            value={manualQuestion}
            onChange={(e) => setManualQuestion(e.target.value)}
          />
          <button onClick={() => handleAsk(manualQuestion)}>Ask</button>
        </div>

        {/* Voice Mode */}
        <div className="section">
          <strong>Detected Voice Question:</strong>
          <p>{voiceQuestion}</p>
        </div>

        {/* Answer */}
        <div className="section answer">
          <strong>Copilot Answer:</strong>
          <p>{answer}</p>
        </div>
      </div>
    </>
  );
}

export default OverlayInterviewCopilot;
