import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function PercentCalculator() {
  const { t } = useTranslation();
  const [mode, setMode] = useState('percentOf');
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState(null);

  const calc = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    if (isNaN(numA) || isNaN(numB)) return;
    let r;
    switch (mode) {
      case 'percentOf': r = `${numA}% of ${numB} = ${(numA / 100) * numB}`; break;
      case 'whatPercent': r = `${numA} is ${((numA / numB) * 100).toFixed(2)}% of ${numB}`; break;
      case 'addPercent': r = `${numA} + ${numB}% = ${numA + (numA * numB / 100)}`; break;
      case 'subtractPercent': r = `${numA} - ${numB}% = ${numA - (numA * numB / 100)}`; break;
      case 'percentChange': r = `Change: ${((numB - numA) / numA * 100).toFixed(2)}%`; break;
      default: return;
    }
    setResult(r);
  };

  const labels = {
    percentOf: { a: 'Percentage', b: 'Total', btn: 'Calculate %' },
    whatPercent: { a: 'Value', b: 'Total', btn: 'Find %' },
    addPercent: { a: 'Number', b: 'Percent to add', btn: 'Add %' },
    subtractPercent: { a: 'Number', b: 'Percent to subtract', btn: 'Subtract %' },
    percentChange: { a: 'Old value', b: 'New value', btn: 'Calculate change' },
  };

  const modes = [
    { id: 'percentOf', label: '% of' },
    { id: 'whatPercent', label: '?%' },
    { id: 'addPercent', label: '+%' },
    { id: 'subtractPercent', label: '-%' },
    { id: 'percentChange', label: 'Δ%' },
  ];

  return (
    <div className="animate-fade-in p-1">
      <div className="bg-calc-surface rounded-2xl p-4 shadow-sm">
        <h2 className="font-bold text-calc-text mb-3">Percent Calculator</h2>

        <div className="flex gap-1 mb-3 flex-wrap">
          {modes.map(m => (
            <button key={m.id} onClick={() => { setMode(m.id); setResult(null); }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                mode === m.id ? 'bg-calc-accent text-white' : 'bg-calc-bg text-calc-text-sec'
              }`}>{m.label}</button>
          ))}
        </div>

        <div className="space-y-2 mb-3">
          <input type="number" value={a} onChange={e => setA(e.target.value)} placeholder={labels[mode].a}
            className="w-full bg-calc-bg text-calc-text px-3 py-2 rounded-xl text-sm outline-none" />
          <input type="number" value={b} onChange={e => setB(e.target.value)} placeholder={labels[mode].b}
            className="w-full bg-calc-bg text-calc-text px-3 py-2 rounded-xl text-sm outline-none" />
        </div>

        <button onClick={calc}
          className="w-full py-2.5 bg-calc-eq text-white rounded-xl font-bold text-sm hover:brightness-110 transition-all">{labels[mode].btn}</button>

        {result && (
          <div className="mt-3 p-3 bg-calc-bg rounded-xl animate-bounce-in text-center">
            <div className="font-mono text-calc-accent font-bold text-sm">{result}</div>
          </div>
        )}
      </div>
    </div>
  );
}
