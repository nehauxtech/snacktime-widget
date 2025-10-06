import React, { useState, useRef } from 'react';
import { supabase } from '../lib/supabase';
import svgPaths from '../imports/svg-j3dvmk86rt';

/* ---- Supabase logging ---- */
async function logSnack(snack: string, said?: string) {
  const { error } = await supabase.from('snack_logs').insert({ snack, said });
  if (error) console.error('Supabase insert error →', error);
}

/* ---- Snack logic ---- */
function sample<T>(arr: T[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}
const BUCKETS = {
  hummus: ["🥕 Carrot sticks with hummus", "🥒 Cucumber + hummus", "🫓 Whole-grain pita with hummus"],
  sweet:  ["🍯 Greek yogurt + honey", "🍎 Apple + peanut butter", "🍌 Banana + cocoa nibs"],
  savory: ["🧀 Cheese + whole-grain crackers", "🫘 Roasted chickpeas", "🥑 Avocado rice cake"],
  fresh:  ["🍓 Berries + cottage cheese", "🍊 Orange + a few almonds", "🍉 Watermelon + feta"],
};
const DEFAULT_POOL = [...BUCKETS.fresh, ...BUCKETS.savory, ...BUCKETS.sweet];

function pickFromSpeech(said?: string) {
  const t = (said || '').toLowerCase();
  if (/hummus|chickpea/.test(t)) return sample(BUCKETS.hummus);
  if (/sweet|dessert|choco|sugar|craving/.test(t)) return sample(BUCKETS.sweet);
  if (/salty|savory|chips|spicy|umami/.test(t)) return sample(BUCKETS.savory);
  if (/fresh|light|fruit|watermelon|apple|berry|citrus/.test(t)) return sample(BUCKETS.fresh);
  return sample(DEFAULT_POOL);
}

/* ---- UI pieces (fixed sizing) ---- */
function SuggestionBox({ text }: { text: string }) {
  return (
    <div
      className="relative w-full rounded-[10px] bg-gray-200 min-h-[66px] max-h-24 p-3 overflow-y-auto"
      role="region"
      aria-label="Snack suggestion area"
    >
      <p className="text-[#5d5e60] text-[14px] leading-5 break-words" aria-live="polite">
        {text || 'Snack suggestion will appear here…'}
      </p>
    </div>
  );
}

function HungryButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      className="bg-gray-900 text-white flex h-[44px] w-[120px] items-center justify-center
                 px-[8px] py-[10px] rounded-[8px] hover:bg-gray-800
                 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2 transition-colors"
      onClick={onClick}
      type="button"
      aria-label="Get a snack suggestion"
    >
      <span className="font-semibold text-[14px] leading-[20px]">I’m hungry</span>
    </button>
  );
}

function MicButton({ onClick, isListening }: { onClick: () => void; isListening: boolean }) {
  return (
    <button
      className={`h-[44px] w-[30px] rounded-[14.5px] shrink-0 overflow-hidden
                  transition-all hover:scale-105 focus:outline-none
                  focus:ring-2 focus:ring-gray-400 focus:ring-offset-2
                  ${isListening ? 'animate-pulse' : ''}`}
      onClick={onClick}
      type="button"
      aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
      title="Speak: “I’m hungry” or say a craving like ‘hummus’, ‘sweet’, ‘fresh’"
    >
      <svg className="block h-full w-full" fill="none" viewBox="0 0 30 44" preserveAspectRatio="none">
        <g>
          <rect fill={isListening ? '#fef3c7' : 'white'} height="43" rx="14.5" width="29" x="0.5" y="0.5" />
          <rect height="43" rx="14.5" stroke={isListening ? '#f59e0b' : '#E5E7EB'} width="29" x="0.5" y="0.5" />
          <path d={svgPaths.p1373ea80} fill={isListening ? '#f59e0b' : '#111827'} />
        </g>
      </svg>
    </button>
  );
}

function ActionRow({
  onHungryClick, onMicClick, isListening,
}: { onHungryClick: () => void; onMicClick: () => void; isListening: boolean }) {
  return (
    <div className="flex items-center gap-[12px] w-full">
      <HungryButton onClick={onHungryClick} />
      <MicButton onClick={onMicClick} isListening={isListening} />
    </div>
  );
}

/* ---- Main component ---- */
export default function SnackTimeWidget() {
  const [suggestion, setSuggestion] = useState('');
  const [isListening, setIsListening] = useState(false);
  const recRef = useRef<any>(null);

  const onHungry = () => {
    const s = pickFromSpeech();
    setSuggestion(s);
    logSnack(s);
  };

  const onMic = () => {
    const SR: any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) { setSuggestion('🎤 Voice input not supported in this browser'); return; }

    if (isListening && recRef.current) { recRef.current.stop(); setIsListening(false); return; }

    const rec = new SR();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = 'en-US';

    rec.onstart = () => { setIsListening(true); setSuggestion('🎤 Listening… Say a craving (e.g., hummus / sweet / fresh)'); };
    rec.onresult = (e: any) => {
      const said = e.results[0][0].transcript;
      const pick = pickFromSpeech(said);
      setSuggestion(`🎤 You said: “${said}” — Here’s a suggestion: ${pick}`);
      logSnack(pick, said);
    };
    rec.onerror = () => { setSuggestion('🎤 Sorry, couldn’t hear you. Try again!'); setIsListening(false); };
    rec.onend = () => setIsListening(false);

    recRef.current = rec;
    rec.start();
  };

  return (
    <div className="bg-white relative rounded-[16px] w-full" role="main" aria-label="SnackTime Widget">
      <div className="flex flex-col items-start gap-[16px] p-[16px]">
        <h1 className="text-[20px] font-semibold">SnackTime 🍉</h1>
        <SuggestionBox text={suggestion} />
        <ActionRow onHungryClick={onHungry} onMicClick={onMic} isListening={isListening} />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[16px] border border-gray-200 shadow-[0px_4px_8px_0px_rgba(0,0,0,0.2)] pointer-events-none"
      />
    </div>
  );
}