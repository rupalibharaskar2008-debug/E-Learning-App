
import { useState } from "react";
import axios from "axios";
import API_URL from "../api";

function ChatBoard() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage = message.trim();

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await axios.post(
        `${API_URL}/api/ai-chat`,
        {
          message: userMessage,
        }
      );

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: response.data.answer,
        },
      ]);
    } catch (error) {
      console.log("AI Chat Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Sorry, I couldn't answer right now. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="mx-auto max-w-4xl p-6">
      <div className="overflow-hidden rounded-2xl bg-white shadow-xl">

        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-500 p-5 text-white">
          <h1 className="text-2xl font-bold">
            🤖 Ask LearnHub AI
          </h1>

          <p className="mt-1 text-sm opacity-90">
            Ask questions about React, JavaScript, HTML, CSS,
            Node.js, MongoDB and Computer Science.
          </p>
        </div>

        {/* Chat Messages */}
        <div className="h-[450px] space-y-4 overflow-y-auto bg-gray-50 p-5">

          {messages.length === 0 && (
            <div className="flex h-full items-center justify-center text-center">
              <div>
                <div className="mb-3 text-5xl">🤖</div>

                <h2 className="text-xl font-bold text-gray-700">
                  Hello! I'm LearnHub AI
                </h2>

                <p className="mt-2 text-gray-500">
                  Ask me anything about your course.
                </p>
              </div>
            </div>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.sender === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                  msg.sender === "user"
                    ? "bg-purple-600 text-white"
                    : "bg-white text-gray-800 shadow"
                }`}
              >
                <p className="whitespace-pre-wrap">
                  {msg.text}
                </p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl bg-white px-4 py-3 shadow">
                <span className="text-gray-500">
                  🤖 LearnHub AI is thinking...
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="flex gap-3 border-t bg-white p-4">

          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask your question..."
            className="flex-1 rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
          />

          <button
            onClick={handleSend}
            disabled={loading || !message.trim()}
            className="rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "..." : "Send 🚀"}
          </button>

        </div>
      </div>
    </div>
  );
}

export default ChatBoard;
