import { useState, useRef } from "react";

export default function App() {
  const [messages, setMessages] = useState([]);
  const wsRef = useRef(null);
  const recognitionRef = useRef(null);

  const connectWS = () => {
    if (wsRef.current) return;
    wsRef.current = new WebSocket("ws://localhost:8080");

    wsRef.current.onopen = () => console.log("Connected to Gemini AI");

    wsRef.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setMessages((prev) => [...prev, { bot: data.reply }]);

      if (recognitionRef.current) recognitionRef.current.abort();

      const utterance = new SpeechSynthesisUtterance(data.reply);
      utterance.lang = "en-US";
      utterance.onend = () => {
        console.log("Bot finished speaking, listening again...");
        startListening();
      };
      speechSynthesis.speak(utterance);
    };
  };

  const startListening = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Your browser does not support Web Speech API");
      return;
    }

    recognitionRef.current = new window.webkitSpeechRecognition();
    recognitionRef.current.continuous = false;
    recognitionRef.current.interimResults = false;
    recognitionRef.current.lang = "en-US";

    recognitionRef.current.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setMessages((prev) => [...prev, { user: transcript }]);
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        wsRef.current.send(transcript);
      }
    };

    recognitionRef.current.start();
  };

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: "#f8f9fa",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "2rem",
      }}
    >
      <header style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h1 style={{ fontWeight: "600", color: "#222" }}>🎤 Revolt VoiceChat</h1>
        <p style={{ color: "#555", maxWidth: 500 }}>
          Your smart voice assistant for business — powered by Gemini AI.
        </p>
      </header>

      <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
        <button
          onClick={connectWS}
          style={{
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            padding: "10px 18px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "0.95rem",
          }}
        >
          Connect
        </button>
        <button
          onClick={startListening}
          style={{
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            padding: "10px 18px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "0.95rem",
          }}
        >
          Speak
        </button>
      </div>

      <div
        style={{
          width: "100%",
          maxWidth: "600px",
          backgroundColor: "white",
          border: "1px solid #ddd",
          borderRadius: "10px",
          padding: "1rem",
          boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
          maxHeight: "60vh",
          overflowY: "auto",
        }}
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              marginBottom: "1rem",
              padding: "0.75rem",
              borderRadius: "8px",
              backgroundColor: msg.user ? "#e9f5ff" : "#f1f3f5",
              alignSelf: msg.user ? "flex-end" : "flex-start",
            }}
          >
            {msg.user && (
              <p style={{ margin: 0 }}>
                <b>You:</b> {msg.user}
              </p>
            )}
            {msg.bot && (
              <p style={{ margin: 0 }}>
                <b>Bot:</b> {msg.bot}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
