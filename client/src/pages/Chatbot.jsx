import { useState, useRef, useEffect } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Navbar from "../components/Navbar";

const CHATBOT_WEBHOOK_URL = import.meta.env.VITE_CHATBOT_WEBHOOK_URL;

const TOPICS = [
  {
    key: "pregnancy",
    label: "🤰 Pregnancy",
    msg: "Tell me about pregnancy care",
  },
  { key: "nutrition", label: "🥗 Nutrition", msg: "What should I eat?" },
  {
    key: "baby-care",
    label: "👶 Baby Care",
    msg: "How do I care for my newborn?",
  },
  {
    key: "breastfeeding",
    label: "🍼 Breastfeeding",
    msg: "Help with breastfeeding",
  },
  { key: "sleep", label: "😴 Sleep", msg: "Baby sleep advice" },
  {
    key: "development",
    label: "📈 Development",
    msg: "Baby developmental milestones",
  },
  { key: "health", label: "🏥 Health", msg: "When should I call the doctor?" },
  {
    key: "emotional",
    label: "💝 Emotional Support",
    msg: "I'm feeling overwhelmed",
  },
];

const SUGGESTIONS = [
  "What should I eat during pregnancy?",
  "How to establish a sleep routine?",
  "When to start solid foods?",
  "How to cope with postpartum anxiety?",
  "What are normal developmental milestones?",
];

const BOT_MESSAGE_COMPONENTS = {
  p: ({ children }) => <p className="mt-0 mb-3 last:mb-0">{children}</p>,
  ul: ({ children }) => (
    <ul className="mb-3 space-y-2 pl-5 list-disc">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-3 space-y-2 pl-5 list-decimal">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="pl-1 marker:text-primary">{children}</li>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-gray-900">{children}</strong>
  ),
  h1: ({ children }) => (
    <h1 className="mb-3 text-base font-semibold text-gray-900">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="mb-3 text-base font-semibold text-gray-900">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
      {children}
    </h3>
  ),
};

export default function Chatbot() {
  const sessionIdRef = useRef(
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : String(Date.now()),
  );

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Hello! I'm your Motherly AI assistant. I'm here to help answer your questions about pregnancy, baby care, and motherhood. What would you like to know today?",
      time: "Just now",
    },
  ]);

  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [profileData, setProfileData] = useState(null);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () =>
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });

  useEffect(scrollToBottom, [messages, typing]);

  const loadProfileData = async () => {
    const res = await axios.get("/api/profile");
    return res.data?.profile || null;
  };

  useEffect(() => {
    loadProfileData()
      .then((profile) => setProfileData(profile))
      .catch(() => setProfileData(null));
  }, []);

  const getTime = () =>
    new Date().toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });

  const getBotResponseText = (responseData) => {
    if (typeof responseData === "string") return responseData;

    if (Array.isArray(responseData)) {
      return responseData
        .map((item) => getBotResponseText(item))
        .filter(Boolean)
        .join("\n\n");
    }

    if (responseData && typeof responseData === "object") {
      const preferredKeys = ["response", "reply", "message", "text", "output"];

      for (const key of preferredKeys) {
        const value = responseData[key];

        if (typeof value === "string" && value.trim()) return value;
      }

      return JSON.stringify(responseData, null, 2);
    }

    return "Sorry, I could not understand the chatbot response.";
  };

  const formatBotMessage = (text) => {
    if (!text) return "";

    return text
      .replace(/\r\n/g, "\n")
      .replace(/([.!?])\s+(\*\*[^*]+:\*\*)/g, "$1\n\n$2")
      .replace(/(\*\*[^*]+:\*\*)\s+\*/g, "$1\n\n*")
      .replace(/\s+\*\s+(?=\*\*|[A-Za-z])/g, "\n* ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  };

  const sendMessage = async (text) => {
    if (!text.trim() || typing) return;

    const userMsg = {
      id: Date.now(),
      sender: "user",
      text,
      time: getTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    try {
      if (!CHATBOT_WEBHOOK_URL) {
        throw new Error("Missing VITE_CHATBOT_WEBHOOK_URL");
      }

      const latestProfile =
        profileData || (await loadProfileData().catch(() => null));

      if (!profileData && latestProfile) {
        setProfileData(latestProfile);
      }

      const res = await axios.post(
        CHATBOT_WEBHOOK_URL,
        {
          message: text,
          context: {
            sessionId: sessionIdRef.current,
            profile: latestProfile,
          },
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      const botMsg = {
        id: Date.now() + 1,
        sender: "bot",
        text: formatBotMessage(getBotResponseText(res.data)),
        time: getTime(),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      const errorMsg = {
        id: Date.now() + 1,
        sender: "bot",
        text: "Sorry, I'm having trouble responding right now. Please try again.",
        time: getTime(),
      };

      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setTyping(false);
    }
  };

  const clearChat = () => {
    if (window.confirm("Clear the chat history?")) {
      setMessages([
        {
          id: 1,
          sender: "bot",
          text: "Hello! I'm your Motherly AI assistant. What would you like to know today?",
          time: "Just now",
        },
      ]);
    }
  };

  return (
    <div className="min-h-screen font-poppins bg-bg-light flex flex-col">
      <Navbar variant="dashboard" />

      <section className="flex-1 pt-24 pb-6">
        <div className="max-w-6xl mx-auto px-5 h-full">
          <div className="flex gap-6 h-[calc(100vh-7rem)]">
            {/* Sidebar */}

            <aside className="hidden lg:flex flex-col w-64 gap-5 shrink-0">
              <div className="bg-white rounded-2xl p-5 shadow-soft">
                <h3 className="text-sm font-semibold text-gray-800 mb-4">
                  Quick Topics
                </h3>

                <div className="flex flex-col gap-2">
                  {TOPICS.map((t) => (
                    <button
                      key={t.key}
                      disabled={typing}
                      onClick={() => sendMessage(t.msg)}
                      className="text-left text-sm py-2 px-3 rounded-xl text-gray-600 hover:bg-bg-light hover:text-primary transition-all disabled:opacity-50"
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-soft">
                <h4 className="text-sm font-semibold text-gray-800 mb-3">
                  Suggested Questions
                </h4>

                <div className="flex flex-col gap-2">
                  {SUGGESTIONS.map((s, i) => (
                    <button
                      key={i}
                      disabled={typing}
                      onClick={() => sendMessage(s)}
                      className="text-left text-xs py-2 px-3 rounded-xl bg-bg-light text-gray-600 hover:bg-primary/10 hover:text-primary transition-all leading-snug disabled:opacity-50"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Chat Area */}

            <div className="flex-1 bg-white rounded-2xl shadow-soft flex flex-col overflow-hidden">
              {/* Header */}

              <div className="flex items-center justify-between px-6 py-4 border-b border-border-color">
                <div>
                  <h2 className="text-lg font-bold text-gray-800">
                    Ask Motherly AI
                  </h2>
                  <p className="text-gray-400 text-xs">
                    Your 24/7 companion for motherhood questions
                  </p>
                </div>

                <button
                  onClick={clearChat}
                  className="px-4 py-1.5 rounded-full border border-border-color text-gray-500 text-sm hover:border-primary hover:text-primary transition-all"
                >
                  Clear Chat
                </button>
              </div>

              {/* Messages */}

              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-3 items-end ${msg.sender === "user" ? "flex-row-reverse" : ""}`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-lg shrink-0 ${msg.sender === "bot" ? "bg-primary/10" : "bg-gray-100"}`}
                    >
                      {msg.sender === "bot" ? "🤖" : "👤"}
                    </div>

                    <div
                      className={`max-w-[75%] ${msg.sender === "user" ? "items-end" : "items-start"} flex flex-col`}
                    >
                      <div
                        className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.sender === "user" ? "bg-gradient-to-br from-primary to-primary-dark text-white rounded-br-sm" : "bg-bg-light text-gray-700 rounded-bl-sm"}`}
                      >
                        {msg.sender === "bot" ? (
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={BOT_MESSAGE_COMPONENTS}
                          >
                            {msg.text}
                          </ReactMarkdown>
                        ) : (
                          <p className="whitespace-pre-wrap">{msg.text}</p>
                        )}
                      </div>

                      <span className="text-gray-400 text-xs mt-1 px-1">
                        {msg.time}
                      </span>
                    </div>
                  </div>
                ))}

                {typing && (
                  <div className="flex gap-3 items-end">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-lg">
                      🤖
                    </div>

                    <div className="bg-bg-light rounded-2xl rounded-bl-sm px-4 py-3">
                      <div className="flex gap-1 items-center">
                        <span className="w-2 h-2 rounded-full bg-primary typing-dot" />
                        <span className="w-2 h-2 rounded-full bg-primary typing-dot" />
                        <span className="w-2 h-2 rounded-full bg-primary typing-dot" />
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input */}

              <div className="px-6 py-4 border-t border-border-color">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage(input);
                  }}
                  className="flex gap-3"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask me anything about pregnancy, baby care, or motherhood..."
                    className="flex-1 px-4 py-3 border border-border-color rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm"
                    autoComplete="off"
                  />

                  <button
                    type="submit"
                    disabled={!input.trim() || typing}
                    className="px-6 py-3 rounded-xl bg-gradient-to-br from-primary to-primary-dark text-white font-medium text-sm hover:-translate-y-0.5 hover:shadow-softlg transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    Send ➤
                  </button>
                </form>

                <p className="text-gray-400 text-xs mt-2">
                  ⚠️ This chatbot provides general information. Always consult
                  healthcare professionals for medical advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
