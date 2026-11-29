import { useEffect, useState } from 'react';
import { Volume2, Square } from 'lucide-react';

const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

/** Reads `text` aloud with the browser Text-to-Speech API. Hidden if the browser has no TTS. */
export default function SpeakButton({ text, label = 'Listen to this' }) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => () => { if (supported) window.speechSynthesis.cancel(); }, []);

  if (!supported) return null;

  const toggle = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-IN';
    u.rate = 0.95;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={speaking}
      aria-label={speaking ? 'Stop reading aloud' : label}
      title={speaking ? 'Stop' : label}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink/20 bg-white text-ocean-deep transition hover:bg-ocean-light"
    >
      {speaking ? <Square size={18} fill="currentColor" /> : <Volume2 size={20} />}
    </button>
  );
}
