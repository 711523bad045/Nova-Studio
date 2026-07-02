"use client";

import { useState } from "react";
import { Bot, MessageCircle, Send, X } from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function SupportWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "👋 Hi! I'm Nova AI. Ask me anything about our services, pricing or projects.",
    },
  ]);

  async function sendMessage() {
    if (!message.trim()) return;

    const userMessage = message;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, something went wrong.",
        },
      ]);
    }

    setLoading(false);
  }

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#1d1d1f] text-white shadow-2xl transition-all duration-300 hover:bg-indigo-600 dark:bg-white dark:text-[#1d1d1f] dark:hover:bg-indigo-400 dark:hover:text-white"
        aria-label="Toggle support chat"
      >
        {open ? <X size={26} /> : <MessageCircle size={28} />}
      </button>

      {open && (
        <div className="fixed bottom-28 right-6 z-50 flex h-[550px] w-[360px] flex-col overflow-hidden rounded-3xl border border-[#d2d2d7] bg-white shadow-2xl transition-colors duration-300 dark:border-[#2c2c2e] dark:bg-[#1d1d1f]">

          {/* Header */}

          <div className="flex items-center gap-3 bg-indigo-600 p-5 text-white dark:bg-indigo-500">

            <Bot />

            <div>
              <h3 className="font-semibold">
                Nova AI
              </h3>

              <p className="text-sm opacity-80">
                Powered by Groq
              </p>
            </div>

          </div>

          {/* Messages */}

          <div className="flex-1 space-y-3 overflow-y-auto p-4">

            {messages.map((msg, index) => (

              <div
                key={index}
                className={`rounded-2xl p-3 text-sm ${
                  msg.role === "user"
                    ? "ml-auto w-fit bg-indigo-600 text-white dark:bg-indigo-500"
                    : "mr-auto max-w-[90%] bg-[#f5f5f7] text-[#1d1d1f] dark:bg-[#2c2c2e] dark:text-[#f5f5f7]"
                }`}
              >
                {msg.content}
              </div>

            ))}

            {loading && (

              <div className="rounded-2xl bg-[#f5f5f7] p-3 text-sm text-[#6e6e73] dark:bg-[#2c2c2e] dark:text-[#86868b]">
                Nova AI is typing...
              </div>

            )}

          </div>

          {/* Input */}

          <div className="flex gap-2 border-t border-[#d2d2d7] p-3 dark:border-[#2c2c2e]">

            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              placeholder="Ask something..."
              className="flex-1 rounded-xl border border-[#d2d2d7] bg-white px-4 py-3 text-[#1d1d1f] outline-none transition placeholder:text-[#86868b] focus:border-indigo-600 dark:border-[#2c2c2e] dark:bg-[#161617] dark:text-[#f5f5f7] dark:focus:border-indigo-400"
            />

            <button
              onClick={sendMessage}
              className="rounded-xl bg-indigo-600 px-4 text-white transition hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
            >
              <Send size={18} />
            </button>

          </div>

        </div>
      )}
    </>
  );
}