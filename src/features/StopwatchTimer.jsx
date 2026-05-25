import { useState, useRef, useCallback } from 'react';
import { FiClock } from 'react-icons/fi';

function formatTime(ms) {
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  const cs = Math.floor((ms % 1000) / 10);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

export default function StopwatchTimer() {
  const [mode, setMode] = useState('stopwatch');
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const [countdown, setCountdown] = useState(300);
  const [countdownInput, setCountdownInput] = useState('5');
  const intervalRef = useRef(null);
  const startRef = useRef(0);
  const elapsedRef = useRef(0);

  const stop = useCallback(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setRunning(false);
  }, []);

  const startStopwatch = useCallback(() => {
    if (running) { stop(); return; }
    startRef.current = Date.now();
    elapsedRef.current = time;
    intervalRef.current = setInterval(() => {
      setTime(elapsedRef.current + (Date.now() - startRef.current));
    }, 20);
    setRunning(true);
  }, [running, time, stop]);

  const startCountdown = useCallback(() => {
    if (running) { stop(); setTime(countdown * 1000); return; }
    const target = countdown * 1000;
    setTime(target);
    startRef.current = Date.now();
    intervalRef.current = setInterval(() => {
      const remaining = target - (Date.now() - startRef.current);
      if (remaining <= 0) { setTime(0); clearInterval(intervalRef.current); intervalRef.current = null; setRunning(false); }
      else setTime(remaining);
    }, 20);
    setRunning(true);
  }, [running, countdown, stop]);

  const reset = useCallback(() => {
    stop();
    setTime(0);
    setLaps([]);
  }, [stop]);

  const lap = useCallback(() => {
    if (mode === 'stopwatch' && running) {
      setLaps(prev => [{ time, lap: prev.length + 1 }, ...prev]);
    }
  }, [mode, running, time]);

  const handleStart = () => {
    if (mode === 'stopwatch') startStopwatch();
    else startCountdown();
  };

  return (
    <div className="bg-calc-surface rounded-2xl p-4 space-y-4">
      <div className="flex items-center gap-2 text-calc-text font-bold"><FiClock /> {mode === 'stopwatch' ? 'Stopwatch' : 'Timer'}</div>

      <div className="flex gap-1.5">
        <button onClick={() => { if (!running) { reset(); setMode('stopwatch'); } }}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${mode === 'stopwatch' ? 'bg-calc-accent text-white' : 'bg-calc-bg text-calc-text-sec'}`}>Stopwatch</button>
        <button onClick={() => { if (!running) { reset(); setMode('timer'); } }}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${mode === 'timer' ? 'bg-calc-accent text-white' : 'bg-calc-bg text-calc-text-sec'}`}>Timer</button>
      </div>

      {mode === 'timer' && !running && (
        <div>
          <label className="text-xs text-calc-text-sec mb-1 block">Minutes</label>
          <input type="number" min="0.1" max="999" step="0.1" value={countdownInput} onChange={e => { setCountdownInput(e.target.value); setCountdown(parseFloat(e.target.value || '0') * 60); }}
            className="w-full bg-calc-bg text-calc-text px-3 py-2 rounded-xl text-sm outline-none" />
        </div>
      )}

      <div className="text-center py-6">
        <div className="text-4xl font-mono font-bold tracking-wider text-calc-accent">{formatTime(time)}</div>
      </div>

      <div className="flex gap-2 justify-center">
        <button onClick={handleStart}
          className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${running ? 'bg-red-500/20 text-red-400' : 'bg-calc-accent/20 text-calc-accent'}`}>
          {running ? 'Stop' : mode === 'stopwatch' ? 'Start' : 'Start'}
        </button>
        <button onClick={reset} className="px-4 py-2 rounded-xl bg-calc-bg text-calc-text-sec text-sm font-bold hover:text-calc-text">Reset</button>
        {mode === 'stopwatch' && <button onClick={lap} className={`px-4 py-2 rounded-xl text-sm font-bold ${running ? 'bg-calc-primary/20 text-calc-primary' : 'bg-calc-bg text-calc-text-sec'}`}>Lap</button>}
      </div>

      {laps.length > 0 && (
        <div className="max-h-32 overflow-y-auto space-y-0.5">
          {laps.map(l => (
            <div key={l.lap} className="flex justify-between text-xs px-2 py-1 bg-calc-bg rounded-lg">
              <span className="text-calc-text-sec">Lap {l.lap}</span>
              <span className="text-calc-text font-mono">{formatTime(l.time)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
