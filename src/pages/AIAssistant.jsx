import { useState } from "react";
import axios from "axios";
import MainLayout from "../layouts/MainLayout";
import ChatBubble from "../components/ChatBubble";

export default function AIAssistant() {
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      message:
        "👋 Hello! I'm CampusConnect AI.\n\nAsk me anything about programming, placements, DBMS, Java, Python, or your studies.",
    },
  ]);

  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      message: input,
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/chat",
        {
          message: input,
        }
      );

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          message: res.data.reply,
        },
      ]);

    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          message: "❌ Server Error",
        },
      ]);
    }

    setInput("");
    setLoading(false);
  }

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          🤖 CampusConnect AI
        </h1>

        <div className="bg-slate-100 rounded-2xl p-6 h-[500px] overflow-y-auto space-y-4">

          {messages.map((msg, index) => (
            <ChatBubble
              key={index}
              sender={msg.sender}
              message={msg.message}
            />
          ))}

          {loading && (
            <p className="text-gray-500">
              AI is thinking...
            </p>
          )}

        </div>

        <div className="flex gap-4 mt-6">

          <input
            className="flex-1 border rounded-xl p-4"
            placeholder="Ask anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
          />

          <button
            onClick={sendMessage}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-xl"
          >
            Send
          </button>

        </div>

      </div>
    </MainLayout>
  );
}