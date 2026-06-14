"use client";

import { useState } from "react";

interface Message {
  sender: "AI" | "User";
  text: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "AI",
      text: "👋 Hello! I am your AI Shopping Assistant. How can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");

const handleSend = async () => {
  if (!input.trim()) return;

  const currentInput = input;

  const updatedMessages = [
    ...messages,
    {
      sender: "User" as const,
      text: currentInput,
    },
  ];

  setMessages(updatedMessages);

  setInput("");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: updatedMessages,
      }),
    });

    const data = await response.json();

    setMessages((prev) => [
      ...prev,
      {
        sender: "AI",
        text: data.reply,
      },
    ]);
  } catch {
    setMessages((prev) => [
      ...prev,
      {
        sender: "AI",
        text: "Error connecting to Ollama.",
      },
    ]);
  }
};



  return (
    <main className="flex h-screen items-center justify-center bg-gray-100">
      <div className="flex h-[90vh] w-[800px] flex-col rounded-2xl bg-white shadow-2xl">

        {/* Header */}

        <div className="rounded-t-2xl bg-black p-5 text-white">
          <h1 className="text-2xl font-bold">
            AI Shopping Assistant
          </h1>
          <p className="text-sm text-gray-300">
            Learn AI • Build AI • Secure AI
          </p>
        </div>

        {/* Chat Area */}

        <div className="flex-1 overflow-y-auto p-5 space-y-4">

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.sender === "User"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-[70%] rounded-2xl px-4 py-3 shadow-md ${
                  msg.sender === "User"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-black"
                }`}
              >
                <div className="mb-1 text-xs font-bold">
                  {msg.sender}
                </div>

                <div>{msg.text}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}

        <div className="border-t p-4">
          <div className="flex gap-3">

            <input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSend();
                }
              }}
              className="flex-1 rounded-xl border p-3 outline-none focus:border-blue-500"
            />

            <button
              onClick={handleSend}
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Send
            </button>

          </div>
        </div>

      </div>
    </main>
  );
}
