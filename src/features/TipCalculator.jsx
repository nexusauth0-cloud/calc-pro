import { useState } from 'react';
import { FiDollarSign, FiUsers } from 'react-icons/fi';

const PRESETS = [10, 12, 15, 18, 20, 25];

export default function TipCalculator() {
  const [bill, setBill] = useState('');
  const [tipPct, setTipPct] = useState(15);
  const [split, setSplit] = useState(1);
  const [customTip, setCustomTip] = useState('');

  const billNum = parseFloat(bill) || 0;
  const tipAmount = billNum * (tipPct / 100);
  const total = billNum + tipAmount;
  const perPerson = split > 0 ? total / split : 0;

  return (
    <div className="bg-calc-surface rounded-2xl p-4 space-y-4">
      <div className="flex items-center gap-2 text-calc-text font-bold"><FiDollarSign /> Tip Calculator</div>

      <div>
        <label className="text-xs text-calc-text-sec mb-1 block">Bill Amount</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-calc-text-sec">$</span>
          <input type="number" value={bill} onChange={e => setBill(e.target.value)}
            className="w-full bg-calc-bg text-calc-text pl-8 pr-3 py-2.5 rounded-xl text-lg font-bold outline-none"
            placeholder="0.00" />
        </div>
      </div>

      <div>
        <label className="text-xs text-calc-text-sec mb-1 block">Tip Percentage</label>
        <div className="flex flex-wrap gap-1.5 mb-2">
          {PRESETS.map(p => (
            <button key={p} onClick={() => { setTipPct(p); setCustomTip(''); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                tipPct === p && !customTip ? 'bg-calc-accent text-white' : 'bg-calc-bg text-calc-text-sec hover:text-calc-text'
              }`}>{p}%</button>
          ))}
          <div className="relative">
            <input type="number" value={customTip} onChange={e => { setCustomTip(e.target.value); setTipPct(parseFloat(e.target.value) || 0); }}
              className={`w-16 bg-calc-bg text-calc-text px-2 py-1.5 rounded-lg text-xs font-bold outline-none text-center ${customTip ? 'ring-1 ring-calc-accent' : ''}`}
              placeholder="%"
              onFocus={e => e.target.select()} />
          </div>
        </div>
      </div>

      <div>
        <label className="text-xs text-calc-text-sec mb-1 block flex items-center gap-1"><FiUsers size={12} /> Split ({split})</label>
        <input type="range" min="1" max="20" value={split} onChange={e => setSplit(parseInt(e.target.value))}
          className="w-full accent-calc-accent" />
        <div className="flex justify-between text-[10px] text-calc-text-sec mt-0.5"><span>1</span><span>20</span></div>
      </div>

      <div className="grid grid-cols-3 gap-3 pt-2 border-t border-calc-bg">
        <div>
          <div className="text-[10px] text-calc-text-sec">Tip</div>
          <div className="text-lg font-bold text-calc-accent">${tipAmount.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-[10px] text-calc-text-sec">Total</div>
          <div className="text-lg font-bold text-calc-text">${total.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-[10px] text-calc-text-sec">Each</div>
          <div className="text-lg font-bold text-calc-primary">${perPerson.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
}
