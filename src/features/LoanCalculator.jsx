import { useState } from 'react';
import { FiTrendingUp } from 'react-icons/fi';

export default function LoanCalculator() {
  const [amount, setAmount] = useState('30000');
  const [rate, setRate] = useState('6.5');
  const [years, setYears] = useState('5');

  const p = parseFloat(amount) || 0;
  const r = (parseFloat(rate) || 0) / 100 / 12;
  const n = (parseFloat(years) || 1) * 12;

  const monthly = p > 0 && r > 0 ? (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : p / n;
  const totalPay = monthly * n;
  const totalInt = totalPay - p;

  return (
    <div className="bg-calc-surface rounded-2xl p-4 space-y-4">
      <div className="flex items-center gap-2 text-calc-text font-bold"><FiTrendingUp /> Loan / Mortgage Calculator</div>

      <div className="space-y-3">
        <div>
          <label className="text-xs text-calc-text-sec mb-1 block">Loan Amount ($)</label>
          <input type="number" value={amount} onChange={e => setAmount(e.target.value)}
            className="w-full bg-calc-bg text-calc-text px-3 py-2.5 rounded-xl text-sm font-bold outline-none" />
        </div>
        <div>
          <label className="text-xs text-calc-text-sec mb-1 block">Annual Interest Rate (%)</label>
          <input type="number" step="0.1" value={rate} onChange={e => setRate(e.target.value)}
            className="w-full bg-calc-bg text-calc-text px-3 py-2.5 rounded-xl text-sm font-bold outline-none" />
        </div>
        <div>
          <label className="text-xs text-calc-text-sec mb-1 block">Term (years)</label>
          <input type="number" step="1" value={years} onChange={e => setYears(e.target.value)}
            className="w-full bg-calc-bg text-calc-text px-3 py-2.5 rounded-xl text-sm font-bold outline-none" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 pt-2 border-t border-calc-bg">
        <div>
          <div className="text-[10px] text-calc-text-sec">Monthly</div>
          <div className="text-lg font-bold text-calc-accent">${monthly.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-[10px] text-calc-text-sec">Total Payment</div>
          <div className="text-lg font-bold text-calc-text">${totalPay.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-[10px] text-calc-text-sec">Total Interest</div>
          <div className="text-lg font-bold text-calc-primary">${totalInt.toFixed(2)}</div>
        </div>
      </div>

      <div className="bg-calc-bg rounded-xl h-2 overflow-hidden">
        <div className="h-full bg-calc-accent rounded-xl transition-all" style={{ width: `${p > 0 ? (p / totalPay) * 100 : 0}%` }} />
      </div>
      <div className="flex justify-between text-[10px] text-calc-text-sec">
        <span>Principal: ${p.toLocaleString()}</span>
        <span>Interest: ${totalInt.toFixed(0)}</span>
      </div>
    </div>
  );
}
