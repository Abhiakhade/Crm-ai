import { useState, useRef, useEffect } from "react";
import { useDispatch } from "react-redux";
import { updateForm } from "../features/interactionSlice";
import API from "../services/api";
import VoiceButton from "./VoiceButton";

const TypingIndicator = () => (
  <div className="flex items-start gap-2.5 py-1">
    <div className="w-7 h-7 rounded-full bg-violet-100 text-violet-800 flex items-center justify-center text-[11px] font-medium shrink-0">
      AI
    </div>
    <div className="flex items-center gap-1 bg-white border border-black/10 rounded-tl-sm rounded-tr-2xl rounded-br-2xl rounded-bl-2xl px-4 py-3">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-gray-400 inline-block animate-bounce"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  </div>
);

const Message = ({ msg }) => {
  const isUser = msg.role === "user";
  return (
    <div
      className={`flex items-start gap-2.5 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      <div
        className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-medium shrink-0 ${
          isUser ? "bg-blue-100 text-blue-800" : "bg-violet-100 text-violet-800"
        }`}
      >
        {isUser ? "U" : "AI"}
      </div>
      <div
        className={`px-3.5 py-2.5 text-sm leading-relaxed max-w-[78%] ${
          isUser
            ? "bg-violet-100 text-violet-900 rounded-tl-2xl rounded-tr-[4px] rounded-br-2xl rounded-bl-2xl"
            : "bg-white border border-black/10 text-gray-900 rounded-tl-[4px] rounded-tr-2xl rounded-br-2xl rounded-bl-2xl"
        }`}
      >
        {msg.content}
      </div>
    </div>
  );
};

export default function ChatPanel() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "ai",
      content:
        "Hi! Describe an interaction and I'll help you log it — or ask me anything.",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleInput = (e) => {
    setMessage(e.target.value);
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = "auto";
      ta.style.height = Math.min(ta.scrollHeight, 120) + "px";
    }
  };

  const handleKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      if (message.trim() && !isLoading) sendMessage();
    }
  };

  const sendMessage = async () => {
    if (!message.trim() || isLoading) return;
    const text = message.trim();
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), role: "user", content: text },
    ]);
    setMessage("");
    if (textareaRef.current) textareaRef.current.style.height = "42px";
    setIsLoading(true);
    try {
      const response = await API.post("/chat", { message: text });
      dispatch(updateForm(response.data));
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "ai",
          content: response.data?.reply || "Got it — I've updated the form.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "ai",
          content: "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const canSend = message.trim().length > 0 && !isLoading;

  return (
    <div className="flex flex-col bg-white rounded-2xl border border-black/10 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-black/10">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
          <div>
            <p className="text-[15px] font-medium text-gray-900 m-0 leading-tight">
              AI Assistant
            </p>
            <p className="text-xs text-gray-400 m-0 leading-tight">
              Online · responds instantly
            </p>
          </div>
        </div>
        <span className="text-[11px] bg-gray-100 text-gray-500 border border-black/10 rounded-lg px-2 py-0.5">
          GPT-powered
        </span>
      </div>

      {/* Messages */}
      <div className="flex flex-col gap-3 px-6 py-5 min-h-[220px] max-h-[420px] overflow-y-auto bg-gray-50">
        {messages.map((msg) => (
          <Message key={msg.id} msg={msg} />
        ))}
        {isLoading && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="flex flex-col gap-2 px-5 py-4 border-t border-black/10">
        <textarea
          ref={textareaRef}
          value={message}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          placeholder="Describe an interaction…"
          rows={5}
          className="w-full resize-none min-h-[120px] px-3.5 py-3 text-sm bg-white text-gray-900
      border border-black/20 rounded-xl placeholder-gray-400 leading-relaxed
      transition-all duration-150 focus:outline-none focus:border-violet-500
      focus:ring-2 focus:ring-violet-500/10"
        />

        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-400 pl-0.5 m-0">
            Press{" "}
            <kbd className="bg-gray-100 border border-black/10 rounded px-1 py-0.5 text-[11px]">
              ⌘ Enter
            </kbd>{" "}
            to send
          </p>

          <div className="flex items-center gap-2">
            <span
              className={`text-xs ${message.length > 450 ? "text-amber-500" : "text-gray-400"}`}
            >
              {message.length} / 500
            </span>

            <VoiceButton setMessage={setMessage} />

            <button
              onClick={sendMessage}
              disabled={!canSend}
              aria-label="Send message"
              className="h-[38px] px-4 rounded-xl bg-violet-600 text-violet-50 text-sm font-medium
          flex items-center gap-1.5 shrink-0 transition-all duration-150
          hover:bg-violet-800 active:scale-[0.97]
          disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Send
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
