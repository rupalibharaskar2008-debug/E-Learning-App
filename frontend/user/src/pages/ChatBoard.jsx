import { useState } from "react";
import axios from "axios";

function ChatBoard() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Send message to LearnHub AI
  const handleSend = async () => {
    const userMessage = message.trim();

    if (!userMessage || loading) return;

    // Show user's message
    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userMessage,
      },
    ]);

    // Clear input
    setMessage("");

    // Start loading
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:3000/api/ai-chat",
        {
          message: userMessage,
        }
      );

      console.log("AI RESPONSE:", response.data);

      // Show AI response
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text:
            response.data.answer ||
            response.data.text ||
            "AI ने कोणताही response दिला नाही.",
        },
      ]);
    } catch (error) {
      console.log("AI Chat Error:", error);

      let errorMessage =
        "Sorry, AI response मिळाला नाही. Please try again.";

      // Gemini temporarily busy
      if (error.response?.status === 503) {
        errorMessage =
          "🤖 LearnHub AI is temporarily busy. Please try again in a few seconds.";
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      }

      // Show friendly error
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: errorMessage,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Press Enter to send
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">

      {/* Main Chat Container */}
      <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* ================= HEADER ================= */}
        <div className="bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 p-6 text-white">

          <div className="flex items-center gap-3">

            {/* AI Icon */}
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-2xl backdrop-blur">
              🤖
            </div>

            <div>
              <h1 className="text-2xl font-bold">
                Ask LearnHub AI
              </h1>

              <p className="mt-1 text-sm text-white/90">
                Your AI-powered learning assistant
              </p>
            </div>

          </div>

          <p className="mt-4 text-sm text-white/90">
            Ask questions about React, JavaScript, HTML, CSS,
            Node.js, MongoDB and Computer Science.
          </p>

        </div>

        {/* ================= CHAT AREA ================= */}
        <div className="h-[450px] space-y-4 overflow-y-auto bg-gray-50 p-5">

          {/* Welcome Message */}
          {messages.length === 0 && (
            <div className="flex h-full items-center justify-center text-center">

              <div>

                <div className="mb-4 text-6xl">
                  🤖
                </div>

                <h2 className="text-xl font-bold text-gray-700">
                  Hello! I'm LearnHub AI
                </h2>

                <p className="mt-2 text-gray-500">
                  Ask me anything about your course.
                </p>

                {/* Example Questions */}
                <div className="mt-5 flex flex-wrap justify-center gap-2">

                  <button
                    type="button"
                    onClick={() => setMessage("What is React?")}
                    className="rounded-full border border-purple-300 bg-white px-4 py-2 text-sm text-purple-600 transition hover:bg-purple-50"
                  >
                    What is React?
                  </button>

                  <button
                    type="button"
                    onClick={() => setMessage("What is JavaScript?")}
                    className="rounded-full border border-purple-300 bg-white px-4 py-2 text-sm text-purple-600 transition hover:bg-purple-50"
                  >
                    What is JavaScript?
                  </button>

                  <button
                    type="button"
                    onClick={() => setMessage("What is MongoDB?")}
                    className="rounded-full border border-purple-300 bg-white px-4 py-2 text-sm text-purple-600 transition hover:bg-purple-50"
                  >
                    What is MongoDB?
                  </button>

                </div>

              </div>

            </div>
          )}

          {/* ================= MESSAGES ================= */}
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
                    ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white"
                    : "border border-gray-200 bg-white text-gray-800 shadow-sm"
                }`}
              >

                {/* AI Label */}
                {msg.sender === "ai" && (
                  <div className="mb-1 text-xs font-semibold text-purple-600">
                    🤖 LearnHub AI
                  </div>
                )}

                {/* User Label */}
                {msg.sender === "user" && (
                  <div className="mb-1 text-xs font-semibold text-white/80">
                    You
                  </div>
                )}

                <p className="whitespace-pre-wrap text-sm leading-6">
                  {msg.text}
                </p>

              </div>

            </div>

          ))}

          {/* ================= LOADING ================= */}
          {loading && (
            <div className="flex justify-start">

              <div className="rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm">

                <div className="flex items-center gap-2">

                  <span className="text-lg">
                    🤖
                  </span>

                  <span className="text-sm text-gray-500">
                    LearnHub AI is thinking...
                  </span>

                </div>

              </div>

            </div>
          )}

        </div>

        {/* ================= INPUT AREA ================= */}
        <div className="border-t bg-white p-4">

          <div className="flex gap-3">

            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask your question..."
              autoComplete="off"
              disabled={loading}
              className="flex-1 rounded-xl border-2 border-purple-300 bg-white px-4 py-3 text-black outline-none placeholder:text-gray-400 transition focus:border-purple-600 focus:ring-2 focus:ring-purple-100 disabled:bg-gray-100"
            />

            <button
              type="button"
              onClick={handleSend}
              disabled={loading || !message.trim()}
              className="rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-3 font-semibold text-white transition hover:scale-[1.02] hover:from-purple-700 hover:to-pink-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Thinking..." : "Send 🚀"}
            </button>

          </div>

          <p className="mt-2 text-center text-xs text-gray-400">
            Press Enter to send your question
          </p>

        </div>

      </div>

    </div>
  );
}

export default ChatBoard;