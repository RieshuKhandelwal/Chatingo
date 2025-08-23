"use client";
import Image from "next/image";
import styles from "./page.module.css";
import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [streaming, setStreaming] = useState(false);

  // Normal Chat (non-streaming)
  const handleChat = async () => {
    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      if (!res.ok) throw new Error("Network response was not ok");

      const data = await res.json(); // ✅ Parse JSON
      setResponse(data.response);    // ✅ Show only text
    } catch (error) {
      console.error("Error:", error);
      setResponse("An error occurred: " + error.message);
    }

    setLoading(false);
  };


  // Streaming Chat
  const handleStreamChat = async () => {
    setStreaming(true);
    setResponse("");

    try {
      const res = await fetch("/api/chat-stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      if (!res.ok) throw new Error("Network response was not ok");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        // Split by SSE event boundaries
        const lines = buffer.split("\n\n");
        buffer = lines.pop() || ""; // Keep unfinished chunk

        for (const line of lines) {
          if (line.startsWith("data:")) {
            const data = line.substring(5).trim(); // Remove "data: "

            if (data === "[DONE]") {
              break;
            }

            try {
              const parsed = JSON.parse(data);
              if (parsed.text) {
                setResponse((prev) => prev + parsed.text);
              }
            } catch (err) {
              console.error("Error parsing SSE JSON:", err, data);
            }
          }
        }
      }
    } catch (error) {
      console.error("Error:", error);
      setResponse("An error occurred: " + error.message);
    }

    setStreaming(false);
  };


  return (
    <div className={styles.page}>
      <h1>Get Started with Rieshu, Next.js and Gemini AI</h1>

      <div>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message here..."
          rows={4}
          style={{ width: "100%", padding: "10px", fontSize: "16px" }}
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <button
          onClick={handleChat}
          style={{ padding: "10px 20px", fontSize: "16px", marginRight: "10px" }}
          disabled={loading || streaming}
        >
          {loading ? "Loading..." : "Chat"}
        </button>

        <button
          onClick={handleStreamChat}
          style={{ padding: "10px 20px", fontSize: "16px" }}
          disabled={loading || streaming}
        >
          {streaming ? "Streaming..." : "Stream Chat"}
        </button>
      </div>

      <div>
        {response && (
          <div
            style={{
              marginTop: "20px",
              padding: "10px",
              border: "1px solid #ccc",
              whiteSpace: "pre-wrap",
            }}
          >
            <h2>Response:</h2>
            <p>{response}</p>
          </div>
        )}
      </div>
    </div>
  );
}
