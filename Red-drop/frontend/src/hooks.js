import { useState, useRef, useCallback } from "react";

export function useStored(key, init) {
  const [v, setV] = useState(() => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : init; } catch { return init; }
  });
  const set = useCallback((n) => { setV(n); try { localStorage.setItem(key, JSON.stringify(n)); } catch {} }, [key]);
  return [v, set];
}

export function useToast() {
  const [text, setText] = useState("");
  const timer = useRef();
  const say = useCallback((m) => {
    setText(m); clearTimeout(timer.current);
    timer.current = setTimeout(() => setText(""), 2800);
  }, []);
  return [text, say];
}
