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
    } catch (err) {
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
        className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600 text-white shadow-2xl"
      >
        {open ? <X size={26} /> : <MessageCircle size={28} />}
      </button>

      {open && (
        <div className="fixed bottom-28 right-6 z-50 flex h-[550px] w-[360px] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">

          {/* Header */}

          <div className="flex items-center gap-3 bg-indigo-600 p-5 text-white">

            <Bot />

            <div>
              <h3 className="font-bold">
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
                    ? "ml-auto w-fit bg-indigo-600 text-white"
                    : "mr-auto max-w-[90%] bg-slate-100"
                }`}
              >
                {msg.content}
              </div>

            ))}

            {loading && (

              <div className="rounded-2xl bg-slate-100 p-3 text-sm">
                Nova AI is typing...
              </div>

            )}

          </div>

          {/* Input */}

          <div className="flex gap-2 border-t p-3">

            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              placeholder="Ask something..."
              className="flex-1 rounded-xl border px-4 py-3 outline-none"
            />

            <button
              onClick={sendMessage}
              className="rounded-xl bg-indigo-600 px-4 text-white"
            >
              <Send size={18} />
            </button>

          </div>

        </div>
      )}
    </>
  );
}