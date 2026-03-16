import React, { useState, useEffect } from "react";

function App() {
  const [question, setQuestion] = useState("");
  const [interviewAnswer, setInterviewAnswer] = useState("");

  useEffect(() => {
    if (question.trim() !== "") {
      setInterviewAnswer(""); // reset answer for new question
      const eventSource = new EventSource(`/api/interview-stream?q=${encodeURIComponent(question)}`);

      eventSource.onmessage = (event) => {
        setInterviewAnswer((prev) => prev + event.data);
      };

      eventSource.onerror = () => {
        eventSource.close();
      };

      return () => {
        eventSource.close();
      };
    }
  }, [question]);

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;
      setQuestion(spokenText); // auto triggers streaming AI
    };
    recognition.start();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Interview Copilot (Streaming)</h1>
      <input
        type="text"
        placeholder="Type interviewer question..."
        onChange={(e) => setQuestion(e.target.value)}
      />
      <button onClick={startListening}>🎤 Speak Question</button>

      <h2>Answer (Streaming):</h2>
      <p>{interviewAnswer}</p>
    </div>
  );
}

export default App;

