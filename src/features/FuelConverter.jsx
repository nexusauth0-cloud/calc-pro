import { useState } from 'react';
import { FiDroplet } from 'react-icons/fi';

export default function FuelConverter() {
  const [value, setValue] = useState('10');
  const [from, setFrom] = useState('mpg');
  const [to, setTo] = useState('l_100km');

  const convert = (val, f, t) => {
    const v = parseFloat(val);
    if (isNaN(v)) return '';
    let l100km;
    if (f === 'mpg') l100km = 235.215 / v;
    else if (f === 'l_100km') l100km = v;
    else if (f === 'kmpl') l100km = 100 / v;
    else return '';
    if (t === 'mpg') return (235.215 / l100km).toFixed(2);
    if (t === 'l_100km') return l100km.toFixed(2);
    if (t === 'kmpl') return (100 / l100km).toFixed(2);
    return '';
  };

  const result = convert(value, from, to);

  return (
    <div className="bg-calc-surface rounded-2xl p-4 space-y-4">
      <div className="flex items-center gap-2 text-calc-text font-bold"><FiDroplet /> Fuel Economy Converter</div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-calc-text-sec mb-1 block">From</label>
          <select value={from} onChange={e => setFrom(e.target.value)}
            className="w-full bg-calc-bg text-calc-text px-3 py-2 rounded-xl text-sm outline-none">
            <option value="mpg">MPG (US)</option>
            <option value="l_100km">L/100km</option>
            <option value="kmpl">km/L</option>
          </select>
          <input type="number" value={value} onChange={e => setValue(e.target.value)}
            className="w-full bg-transparent text-calc-text text-2xl font-bold mt-1 outline-none" />
        </div>
        <div>
          <label className="text-xs text-calc-text-sec mb-1 block">To</label>
          <select value={to} onChange={e => setTo(e.target.value)}
            className="w-full bg-calc-bg text-calc-text px-3 py-2 rounded-xl text-sm outline-none">
            <option value="mpg">MPG (US)</option>
            <option value="l_100km">L/100km</option>
            <option value="kmpl">km/L</option>
          </select>
          <div className="text-calc-accent text-2xl font-bold mt-1">{result || '0'}</div>
        </div>
      </div>
    </div>
  );
}
