import React from "react";
import OverlayInterviewCopilot from "./components/OverlayInterviewCopilot";  // ✅ correct path
import "./components/Overlay.css";

function App() {
  return (
    <div className="App">
      {/* Background content for blur test */}
      <div
        style={{
          height: "100vh",
          background: "linear-gradient(135deg, #ff9a9e, #fad0c4, #fbc2eb)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "32px",
          fontWeight: "bold",
          color: "#333",
        }}
      >
        Background Content (Blur Test)
      </div>

      {/* Overlay Copilot */}
      <OverlayInterviewCopilot />
    </div>
  );
}

export default App;
