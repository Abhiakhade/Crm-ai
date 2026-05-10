import { useState, useRef } from "react";

const STATES = { IDLE: "idle", LISTENING: "listening", ERROR: "error" };

export default function VoiceButton({ setMessage }) {
  const [state, setState] = useState(STATES.IDLE);
  const recognitionRef = useRef(null);

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setState(STATES.ERROR);
      return;
    }

    if (state === STATES.LISTENING) {
      recognitionRef.current?.stop();
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognitionRef.current = recognition;

    recognition.onstart = () => setState(STATES.LISTENING);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setMessage(transcript);
      setState(STATES.IDLE);
    };

    recognition.onerror = () => setState(STATES.ERROR);
    recognition.onend = () => setState(STATES.IDLE);

    recognition.start();
  };

  const isListening = state === STATES.LISTENING;
  const isError = state === STATES.ERROR;

  return (
    <div className="relative flex items-center justify-center">
      {isListening && (
        <span className="absolute inset-0 rounded-full animate-ping border-2 border-red-400 opacity-60" />
      )}
      <button
        onClick={startListening}
        aria-label={isListening ? "Stop listening" : "Start voice input"}
        className={`
          relative w-12 h-12 rounded-full flex items-center justify-center
          transition-all duration-200 active:scale-95 focus:outline-none
          focus:ring-2 focus:ring-offset-2
          ${
            isListening
              ? "bg-red-50 text-red-600 border border-red-200 focus:ring-red-300"
              : isError
                ? "bg-amber-50 text-amber-600 border border-amber-200 focus:ring-amber-300"
                : "bg-blue-50 text-blue-600 border border-blue-200 focus:ring-blue-300"
          }
        `}
      >
        {isListening ? (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <rect x="5" y="5" width="10" height="10" rx="1" />
          </svg>
        ) : (
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z"
            />
            <path
              strokeLinecap="round"
              d="M19 10a7 7 0 0 1-14 0M12 19v3M9 22h6"
            />
          </svg>
        )}
      </button>

      {isListening && (
        <div className="absolute -bottom-6 flex items-end gap-0.5 h-4">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className="w-1 bg-red-400 rounded-full animate-bounce"
              style={{
                height: `${[40, 70, 100, 60, 80][i]}%`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
