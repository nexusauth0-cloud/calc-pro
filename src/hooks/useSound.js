import { useCallback, useRef } from 'react';

let audioCtx = null;

function getCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function playTone(freq, duration, type = 'sine', vol = 0.08) {
  try {
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // audio context may be unavailable (e.g. before user gesture); ignore
  }
}

export function useSound() {
  const enabled = useRef(true);

  const click = useCallback(() => playTone(800, 0.05, 'sine', 0.06), []);
  const eq = useCallback(() => playTone(1200, 0.08, 'sine', 0.08), []);
  const clear = useCallback(() => playTone(400, 0.1, 'sawtooth', 0.04), []);
  const error = useCallback(() => playTone(200, 0.2, 'sawtooth', 0.1), []);

  const toggle = useCallback(() => {
    enabled.current = !enabled.current;
    return enabled.current;
  }, []);

  return { click, eq, clear, error, toggle, enabled };
}
