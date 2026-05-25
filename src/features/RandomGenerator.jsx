import { useState, useCallback } from 'react';
import { FiShuffle } from 'react-icons/fi';

export default function RandomGenerator() {
  const [mode, setMode] = useState('number');
  const [min, setMin] = useState('1');
  const [max, setMax] = useState('100');
  const [count, setCount] = useState('1');
  const [result, setResult] = useState([]);
  const [pwdLen, setPwdLen] = useState('12');
  const [pwdOpts, setPwdOpts] = useState({ upper: true, lower: true, digits: true, special: false });
  const [diceSides, setDiceSides] = useState('6');
  const [diceCount, setDiceCount] = useState('1');

  const genNumber = useCallback(() => {
    const mn = parseInt(min) || 0;
    const mx = parseInt(max) || 100;
    const n = parseInt(count) || 1;
    const res = [];
    for (let i = 0; i < n; i++) {
      res.push(Math.floor(Math.random() * (mx - mn + 1)) + mn);
    }
    setResult(res);
  }, [min, max, count]);

  const genPassword = useCallback(() => {
    const len = parseInt(pwdLen) || 12;
    let chars = '';
    if (pwdOpts.upper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (pwdOpts.lower) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (pwdOpts.digits) chars += '0123456789';
    if (pwdOpts.special) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    if (!chars) chars = 'abcdefghijklmnopqrstuvwxyz';
    let pwd = '';
    for (let i = 0; i < len; i++) pwd += chars[Math.floor(Math.random() * chars.length)];
    setResult([pwd]);
  }, [pwdLen, pwdOpts]);

  const genDice = useCallback(() => {
    const sides = parseInt(diceSides) || 6;
    const n = parseInt(diceCount) || 1;
    const res = [];
    for (let i = 0; i < n; i++) res.push(Math.floor(Math.random() * sides) + 1);
    setResult(res);
  }, [diceSides, diceCount]);

  const handleGenerate = () => {
    if (mode === 'number') genNumber();
    else if (mode === 'password') genPassword();
    else if (mode === 'dice') genDice();
  };

  return (
    <div className="bg-calc-surface rounded-2xl p-4 space-y-4">
      <div className="flex items-center gap-2 text-calc-text font-bold"><FiShuffle /> Random Generator</div>

      <div className="flex gap-1.5">
        {['number', 'password', 'dice'].map(m => (
          <button key={m} onClick={() => setMode(m)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${mode === m ? 'bg-calc-accent text-white' : 'bg-calc-bg text-calc-text-sec'}`}>
            {m === 'number' ? 'Numbers' : m === 'password' ? 'Passwords' : 'Dice'}
          </button>
        ))}
      </div>

      {mode === 'number' && (
        <div className="grid grid-cols-3 gap-2">
          <div><label className="text-xs text-calc-text-sec mb-1 block">Min</label><input type="number" value={min} onChange={e => setMin(e.target.value)} className="w-full bg-calc-bg text-calc-text px-2 py-2 rounded-xl text-sm text-center outline-none" /></div>
          <div><label className="text-xs text-calc-text-sec mb-1 block">Max</label><input type="number" value={max} onChange={e => setMax(e.target.value)} className="w-full bg-calc-bg text-calc-text px-2 py-2 rounded-xl text-sm text-center outline-none" /></div>
          <div><label className="text-xs text-calc-text-sec mb-1 block">Count</label><input type="number" min="1" max="50" value={count} onChange={e => setCount(e.target.value)} className="w-full bg-calc-bg text-calc-text px-2 py-2 rounded-xl text-sm text-center outline-none" /></div>
        </div>
      )}

      {mode === 'password' && (
        <div className="space-y-2">
          <div><label className="text-xs text-calc-text-sec mb-1 block">Length</label><input type="number" min="4" max="64" value={pwdLen} onChange={e => setPwdLen(e.target.value)} className="w-full bg-calc-bg text-calc-text px-3 py-2 rounded-xl text-sm text-center outline-none" /></div>
          <div className="flex flex-wrap gap-2">
            {[{ k: 'upper', l: 'A-Z' }, { k: 'lower', l: 'a-z' }, { k: 'digits', l: '0-9' }, { k: 'special', l: '!@#' }].map(opt => (
              <button key={opt.k} onClick={() => setPwdOpts(p => ({ ...p, [opt.k]: !p[opt.k] }))}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${pwdOpts[opt.k] ? 'bg-calc-accent text-white' : 'bg-calc-bg text-calc-text-sec'}`}>{opt.l}</button>
            ))}
          </div>
        </div>
      )}

      {mode === 'dice' && (
        <div className="grid grid-cols-2 gap-2">
          <div><label className="text-xs text-calc-text-sec mb-1 block">Sides</label><input type="number" min="2" max="100" value={diceSides} onChange={e => setDiceSides(e.target.value)} className="w-full bg-calc-bg text-calc-text px-2 py-2 rounded-xl text-sm text-center outline-none" /></div>
          <div><label className="text-xs text-calc-text-sec mb-1 block">Dice</label><input type="number" min="1" max="20" value={diceCount} onChange={e => setDiceCount(e.target.value)} className="w-full bg-calc-bg text-calc-text px-2 py-2 rounded-xl text-sm text-center outline-none" /></div>
        </div>
      )}

      <button onClick={handleGenerate}
        className="w-full py-2.5 bg-calc-accent text-white rounded-xl text-sm font-bold hover:brightness-110 transition-all">
        Generate
      </button>

      <div className="bg-calc-bg rounded-xl p-3 min-h-[3rem]">
        {result.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {result.map((r, i) => (
              <span key={i} className="px-2.5 py-1 bg-calc-surface rounded-lg text-sm font-bold text-calc-accent">{r}</span>
            ))}
          </div>
        ) : (
          <div className="text-xs text-calc-text-sec text-center py-2">Click Generate</div>
        )}
      </div>
    </div>
  );
}
