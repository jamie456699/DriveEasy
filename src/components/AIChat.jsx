import React, { useState, useRef, useEffect } from "react";

const suggestions = [
  "Which car is best for a family trip?",
  "What is your cheapest car?",
  "Do you have luxury cars?",
  "How do I book a car?",
];

export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! I am DriveEasy AI Assistant 🚗 I can help you find the perfect car, answer questions about pricing, insurance, locations and bookings. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(
    function () {
      if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
      }
    },
    [messages],
  );

  async function sendMessage(text) {
    const userMessage = text || input;
    if (!userMessage.trim()) return;

    setMessages(function (prev) {
      return [...prev, { role: "user", content: userMessage }];
    });
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/.netlify/functions/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are DriveEasy AI Assistant, a helpful car rental assistant for DriveEasy Nigeria — a premium car rental company. 

DriveEasy offers 16 cars across 4 categories:
- Economy: Toyota Corolla ($45/day), Honda Civic ($50/day), Hyundai Elantra ($42/day), Nissan Sentra ($40/day)
- SUV: Range Rover Sport ($180/day), BMW X5 ($160/day), Mercedes GLE ($175/day), Toyota Land Cruiser ($165/day)
- Luxury: Mercedes S-Class ($280/day), BMW 7 Series ($260/day), Rolls Royce Ghost ($850/day), Bentley Flying Spur ($750/day)
- Sports: Lamborghini Urus ($650/day), Ferrari Roma ($900/day), Porsche 911 ($550/day), McLaren Artura ($780/day)

All cars are 2025 models. We have 6 locations: Lagos Airport, Abuja Airport, Victoria Island, Lekki, Port Harcourt, Ikeja.

Be friendly, helpful and concise. Always recommend cars based on the customer needs and budget. Keep responses short and to the point.`,
          messages: [{ role: "user", content: userMessage }],
        }),
      });

      const data = await response.json();
      const reply =
        data.content && data.content[0]
          ? data.content[0].text
          : "Sorry I could not process that. Please try again.";

      setMessages(function (prev) {
        return [...prev, { role: "assistant", content: reply }];
      });
    } catch (e) {
      setMessages(function (prev) {
        return [
          ...prev,
          {
            role: "assistant",
            content:
              "Sorry I am having trouble connecting right now. Please call us on +234 801 234 5678 for immediate assistance!",
          },
        ];
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat window */}
      {open && (
        <div className="absolute bottom-16 right-0 w-80 sm:w-96 bg-[#0d1117] border border-white/10 rounded-2xl shadow-2xl shadow-black/50 overflow-hidden mb-4">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#00e5c3]/10 to-[#7b5cfa]/10 border-b border-white/5 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00e5c3] to-[#7b5cfa] flex items-center justify-center">
                <span className="text-lg">🚗</span>
              </div>
              <div>
                <p className="text-white font-bold text-sm">DriveEasy AI</p>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-green-400 text-xs">Online</span>
                </div>
              </div>
            </div>
            <button
              onClick={function () {
                setOpen(false);
              }}
              className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-[#5a6480] hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="h-72 overflow-y-auto p-4 space-y-3">
            {messages.map(function (msg, i) {
              return (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-xs px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] font-medium rounded-br-sm"
                        : "bg-[#131922] text-white rounded-bl-sm border border-white/5"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              );
            })}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-[#131922] border border-white/5 px-4 py-3 rounded-2xl rounded-bl-sm">
                  <div className="flex gap-1">
                    <span
                      className="w-2 h-2 bg-[#00e5c3] rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    />
                    <span
                      className="w-2 h-2 bg-[#00e5c3] rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="w-2 h-2 bg-[#00e5c3] rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions */}
          {messages.length === 1 && (
            <div className="px-4 pb-3 flex flex-wrap gap-2">
              {suggestions.map(function (s, i) {
                return (
                  <button
                    key={i}
                    onClick={function () {
                      sendMessage(s);
                    }}
                    className="px-3 py-1.5 bg-[#131922] border border-white/10 rounded-full text-xs text-[#8892aa] hover:text-white hover:border-[#00e5c3]/30 transition-all duration-200"
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-white/5">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={function (e) {
                  setInput(e.target.value);
                }}
                onKeyDown={function (e) {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Ask me anything..."
                className="flex-1 bg-[#131922] border border-white/5 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors placeholder-[#5a6480]"
              />
              <button
                onClick={function () {
                  sendMessage();
                }}
                disabled={loading || !input.trim()}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
                  loading || !input.trim()
                    ? "bg-[#131922] text-[#5a6480] cursor-not-allowed"
                    : "bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] hover:shadow-lg hover:shadow-[#00e5c3]/25"
                }`}
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-[#5a6480] border-t-white rounded-full animate-spin" />
                ) : (
                  <span className="text-sm">➤</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle button */}
      <button
        onClick={function () {
          setOpen(!open);
        }}
        className={`w-14 h-14 rounded-2xl shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${
          open
            ? "bg-[#131922] border border-white/10 text-white"
            : "bg-gradient-to-br from-[#00e5c3] to-[#7b5cfa] text-[#060810] shadow-[#00e5c3]/30"
        }`}
      >
        {open ? (
          <span className="text-xl">✕</span>
        ) : (
          <span className="text-2xl">🚗</span>
        )}
      </button>

      {/* Notification dot */}
      {!open && (
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
          <span className="text-white text-xs font-bold">1</span>
        </div>
      )}
    </div>
  );
}
