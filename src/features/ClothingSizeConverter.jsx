import { useState } from 'react';
import { FiTag } from 'react-icons/fi';

const SIZE_TYPES = [
  { id: 'women_dress', label: 'Women Dress' },
  { id: 'men_suit', label: 'Men Suit' },
  { id: 'shoes', label: 'Shoes' },
];

const WOMEN_DRESS = [
  { us: '0', uk: '4', eu: '32', jp: '5' },
  { us: '2', uk: '6', eu: '34', jp: '7' },
  { us: '4', uk: '8', eu: '36', jp: '9' },
  { us: '6', uk: '10', eu: '38', jp: '11' },
  { us: '8', uk: '12', eu: '40', jp: '13' },
  { us: '10', uk: '14', eu: '42', jp: '15' },
  { us: '12', uk: '16', eu: '44', jp: '17' },
  { us: '14', uk: '18', eu: '46', jp: '19' },
  { us: '16', uk: '20', eu: '48', jp: '21' },
];

const MEN_SUIT = [
  { us: '34', uk: '34', eu: '44', jp: 'S' },
  { us: '36', uk: '36', eu: '46', jp: 'S' },
  { us: '38', uk: '38', eu: '48', jp: 'M' },
  { us: '40', uk: '40', eu: '50', jp: 'M' },
  { us: '42', uk: '42', eu: '52', jp: 'L' },
  { us: '44', uk: '44', eu: '54', jp: 'L' },
  { us: '46', uk: '46', eu: '56', jp: 'XL' },
  { us: '48', uk: '48', eu: '58', jp: 'XL' },
  { us: '50', uk: '50', eu: '60', jp: 'XXL' },
];

const SHOES = [
  { us: '5', uk: '3', eu: '35', jp: '21.5' },
  { us: '6', uk: '4', eu: '36', jp: '22.5' },
  { us: '7', uk: '5', eu: '37', jp: '23.5' },
  { us: '8', uk: '6', eu: '38', jp: '24.5' },
  { us: '9', uk: '7', eu: '40', jp: '25.5' },
  { us: '10', uk: '8', eu: '41', jp: '26.5' },
  { us: '11', uk: '9', eu: '42', jp: '27.5' },
  { us: '12', uk: '10', eu: '43', jp: '28.5' },
  { us: '13', uk: '11', eu: '44', jp: '29.5' },
];

const SIZE_MAP = { women_dress: WOMEN_DRESS, men_suit: MEN_SUIT, shoes: SHOES };
const REGIONS = ['us', 'uk', 'eu', 'jp'];

export default function ClothingSizeConverter() {
  const [type, setType] = useState('women_dress');
  const [fromRegion, setFromRegion] = useState('us');
  const [fromSize, setFromSize] = useState('');
  const [toRegion, setToRegion] = useState('eu');

  const sizes = SIZE_MAP[type];
  const row = sizes.find(r => r[fromRegion] === fromSize);

  return (
    <div className="bg-calc-surface rounded-2xl p-4 space-y-4">
      <div className="flex items-center gap-2 text-calc-text font-bold"><FiTag /> Clothing Size</div>

      <div className="flex gap-1.5">
        {SIZE_TYPES.map(t => (
          <button key={t.id} onClick={() => setType(t.id)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${type === t.id ? 'bg-calc-accent text-white' : 'bg-calc-bg text-calc-text-sec'}`}>{t.label}</button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <select value={fromRegion} onChange={e => { setFromRegion(e.target.value); setFromSize(''); }}
            className="w-full bg-calc-bg text-calc-text px-3 py-2 rounded-xl text-xs outline-none mb-1">
            {REGIONS.map(r => <option key={r} value={r}>{r.toUpperCase()}</option>)}
          </select>
          <select value={fromSize} onChange={e => setFromSize(e.target.value)}
            className="w-full bg-calc-bg text-calc-text px-3 py-2 rounded-xl text-sm outline-none">
            <option value="">Select</option>
            {sizes.map((r, i) => <option key={i} value={r[fromRegion]}>{r[fromRegion]}</option>)}
          </select>
        </div>
        <div>
          <select value={toRegion} onChange={e => setToRegion(e.target.value)}
            className="w-full bg-calc-bg text-calc-text px-3 py-2 rounded-xl text-xs outline-none mb-1">
            {REGIONS.map(r => <option key={r} value={r}>{r.toUpperCase()}</option>)}
          </select>
          <div className="bg-calc-bg rounded-xl px-3 py-5 text-center">
            <span className="text-2xl font-bold text-calc-accent">{row ? row[toRegion] : '-'}</span>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead><tr className="text-calc-text-sec">{REGIONS.map(r => <th key={r} className="px-2 py-1 text-left">{r.toUpperCase()}</th>)}</tr></thead>
          <tbody>{sizes.map((r, i) => (
            <tr key={i} className={row === r ? 'text-calc-accent font-bold' : 'text-calc-text'}>
              {REGIONS.map(reg => <td key={reg} className="px-2 py-1">{r[reg]}</td>)}
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
