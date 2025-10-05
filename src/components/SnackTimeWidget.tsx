import { useState, useRef } from "react";
import svgPaths from "../imports/svg-j3dvmk86rt";

/* ---------- Snack logic (speech-aware) ---------- */
function sample<T>(arr: T[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const BUCKETS = {
  hummus: [
    "🥕 Carrot sticks with hummus",
    "🥒 Cucumber + hummus",
    "🫓 Whole-grain pita with hummus",
  ],
  sweet: [
    "🍯 Greek yogurt + honey",
    "🍎 Apple + peanut butter",
    "🍌 Banana + cocoa nibs",
  ],
  savory: [
    "🧀 Cheese + whole-grain crackers",
    "🫘 Roasted chickpeas",
    "🥑 Avocado rice cake",
  ],
  fresh: [
    "🍓 Berries + cottage cheese",
    "🍊 Orange + a few almonds",
    "🍉 Watermelon + feta",
  ],
};

const DEFAULT_POOL = [
  ...BUCKETS.fresh,
  ...BUCKETS.savory,
  ...BUCKETS.sweet,
];

function getSnackSuggestionFromSpeech(said?: string): string {
  const text = (said || "").toLowerCase();

  if (/hummus|chickpea/.test(text)) return sample(BUCKETS.hummus);
  if (/sweet|dessert|choco|sugar|craving/.test(text)) return sample(BUCKETS.sweet);
  if (/salty|savory|chips|spicy|umami/.test(text)) return sample(BUCKETS.savory);
  if (/fresh|light|fruit|watermelon|apple|berry|citrus/.test(text)) return sample(BUCKETS.fresh);

  return sample(DEFAULT_POOL);
}

/* ---------- UI pieces ---------- */
interface SuggestionBoxProps {
  suggestion: string;
}

function SuggestionBox({ suggestion }: SuggestionBoxProps) {
  return (
    <div
      className="
        relative w-full rounded-[10px] bg-gray-200
        min-h-[66px] max-h-24 p-3
        overflow-y-auto
      "
      role="region"
      aria-label="Snack suggestion area"
    >
      <p
        className="
          text-[#5d5e60] text-[14px] leading-5
          whitespace-normal break-words
        "
        aria-live="polite"
      >
        {suggestion || "Snack suggestion will appear here…"}
      </p>
    </div>
  );
}

interface HungryButtonProps {
  onClick: () => void;
}

function HungryButton({ onClick }: HungryButtonProps) {
  return (
    <button
      className="bg-gray-900 flex h-[44px] items-center justify-center px-[8px] py-[10px] rounded-[8px] w-[100px] hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2 transition-colors"
      onClick={onClick}
      aria-label="Get a snack suggestion"
      type="button"
    >
      <span className="font-semibold leading-[20px] text-[14px] text-white">
        I’m hungry
      </span>
    </button>
  );
}

interface MicButtonProps {
  onClick: () => void;
  isListening: boolean;
}

function MicButton({ onClick, isListening }: MicButtonProps) {
  return (
    <button
      className={`h-[44px] w-[30px] rounded-[14.5px] transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 ${
        isListening ? "animate-pulse" : ""
      }`}
      onClick={onClick}
      aria-label={isListening ? "Stop voice input" : "Start voice input"}
      type="button"
      title="Speak: “I’m hungry” or say a craving like ‘hummus’, ‘sweet’, ‘fresh’"
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 44">
        <g>
          <rect
            fill={isListening ? "#fef3c7" : "white"}
            height="43"
            rx="14.5"
            width="29"
            x="0.5"
            y="0.5"
          />
          <rect
            height="43"
            rx="14.5"
            stroke={isListening ? "#f59e0b" : "#E5E7EB"}
            width="29"
            x="0.5"
            y="0.5"
          />
          <path d={svgPaths.p1373ea80} fill={isListening ? "#f59e0b" : "#111827"} />
        </g>
      </svg>
    </button>
  );
}

interface ActionRowProps {
  onHungryClick: () => void;
  onMicClick: () => void;
  isListening: boolean;
}

function ActionRow({ onHungryClick, onMicClick, isListening }: ActionRowProps) {
  return (
    <div className="flex gap-[12px] items-center justify-start w-full">
      <HungryButton onClick={onHungryClick} />
      <MicButton onClick={onMicClick} isListening={isListening} />
    </div>
  );
}

/* ---------- Main component ---------- */
export default function SnackTimeWidget() {
  const [suggestion, setSuggestion] = useState<string>("");
  const [isListening, setIsListening] = useState<boolean>(false);
  const recognitionRef = useRef<any>(null);

  const handleHungryClick = () => {
    const newSuggestion = getSnackSuggestionFromSpeech();
    setSuggestion(newSuggestion);
  };

  const handleMicClick = () => {
    const SR: any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      setSuggestion("🎤 Voice input not supported in this browser");
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SR();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setIsListening(true);
      setSuggestion("🎤 Listening… Say a craving (e.g., hummus / sweet / fresh)");
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      const pick = getSnackSuggestionFromSpeech(transcript);
      setSuggestion(`🎤 You said: “${transcript}” — Here’s a suggestion: ${pick}`);
    };

    recognition.onerror = () => {
      setSuggestion("🎤 Sorry, couldn’t hear you. Try again!");
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  return (
    <div
      className="bg-white relative rounded-[16px] size-full min-h-[200px]"
      role="main"
      aria-label="SnackTime Widget"
    >
      {/* Left-aligned layout */}
      <div className="flex flex-col items-start gap-[16px] p-[16px]">
        <h1 className="text-[20px] font-semibold">SnackTime 🍉</h1>
        <SuggestionBox suggestion={suggestion} />
        <ActionRow
          onHungryClick={handleHungryClick}
          onMicClick={handleMicClick}
          isListening={isListening}
        />
      </div>

      {/* outer border/shadow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[16px] border border-gray-200 shadow-[0px_4px_8px_0px_rgba(0,0,0,0.2)] pointer-events-none"
      />
    </div>
  );
}