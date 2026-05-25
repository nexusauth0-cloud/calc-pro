import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const CONSTANTS = [
  { name: 'Pi (π)', symbol: 'π', value: '3.14159265358979323846', category: 'Math' },
  { name: 'Euler\'s Number (e)', symbol: 'e', value: '2.71828182845904523536', category: 'Math' },
  { name: 'Golden Ratio (φ)', symbol: 'φ', value: '1.61803398874989484820', category: 'Math' },
  { name: 'Euler–Mascheroni (γ)', symbol: 'γ', value: '0.57721566490153286060', category: 'Math' },
  { name: 'Speed of Light (c)', symbol: 'c', value: '299,792,458 m/s', category: 'Physics' },
  { name: 'Planck Constant (h)', symbol: 'h', value: '6.62607015 × 10⁻³⁴ J·s', category: 'Physics' },
  { name: 'Reduced Planck Const (ħ)', symbol: 'ħ', value: '1.054571817 × 10⁻³⁴ J·s', category: 'Physics' },
  { name: 'Gravitational Const (G)', symbol: 'G', value: '6.67430 × 10⁻¹¹ m³/kg·s²', category: 'Physics' },
  { name: 'Elementary Charge (e)', symbol: 'e', value: '1.602176634 × 10⁻¹⁹ C', category: 'Physics' },
  { name: 'Electron Mass (mₑ)', symbol: 'mₑ', value: '9.1093837015 × 10⁻³¹ kg', category: 'Physics' },
  { name: 'Proton Mass (mₚ)', symbol: 'mₚ', value: '1.67262192369 × 10⁻²⁷ kg', category: 'Physics' },
  { name: 'Neutron Mass (mₙ)', symbol: 'mₙ', value: '1.67492749804 × 10⁻²⁷ kg', category: 'Physics' },
  { name: 'Fine-Structure (α)', symbol: 'α', value: '7.2973525693 × 10⁻³', category: 'Physics' },
  { name: 'Rydberg Constant (R∞)', symbol: 'R∞', value: '10,973,731.568160 m⁻¹', category: 'Physics' },
  { name: 'Avogadro Number (Nₐ)', symbol: 'Nₐ', value: '6.02214076 × 10²³ mol⁻¹', category: 'Chemistry' },
  { name: 'Boltzmann Constant (k)', symbol: 'k', value: '1.380649 × 10⁻²³ J/K', category: 'Chemistry' },
  { name: 'Gas Constant (R)', symbol: 'R', value: '8.314462618 J/(mol·K)', category: 'Chemistry' },
  { name: 'Molar Volume (Vₘ)', symbol: 'Vₘ', value: '22.41396954 L/mol', category: 'Chemistry' },
  { name: 'Stefan-Boltzmann (σ)', symbol: 'σ', value: '5.670374419 × 10⁻⁸ W/m²K⁴', category: 'Physics' },
  { name: 'Magnetic Constant (μ₀)', symbol: 'μ₀', value: '1.25663706212 × 10⁻⁶ N/A²', category: 'Physics' },
  { name: 'Electric Constant (ε₀)', symbol: 'ε₀', value: '8.8541878128 × 10⁻¹² F/m', category: 'Physics' },
];

const CATEGORIES = ['All', 'Math', 'Physics', 'Chemistry'];

export default function ConstantsReference() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = CONSTANTS.filter(c => {
    if (filter !== 'All' && c.category !== filter) return false;
    if (search && !c.name.toLowerCase().includes(search.toLowerCase()) && !c.symbol.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="animate-fade-in p-1">
      <div className="bg-calc-surface rounded-2xl p-4 shadow-sm">
        <h2 className="font-bold text-calc-text mb-3">{t('tools.title')}</h2>

        <input
          value={search} onChange={e => setSearch(e.target.value)}
          placeholder={t('tools.searchConst')}
          className="w-full bg-calc-bg text-calc-text px-3 py-2 rounded-xl text-sm outline-none mb-3"
        />

        <div className="flex gap-1.5 mb-3 flex-wrap">
          {CATEGORIES.map(c => {
            const key = c === 'All' ? 'all' : c.toLowerCase();
            return (
              <button key={c} onClick={() => setFilter(c)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  filter === c ? 'bg-calc-accent text-white' : 'bg-calc-bg text-calc-text-sec hover:text-calc-text'
                }`}>
                {t(`tools.${key}`)}
              </button>
            );
          })}
        </div>

        <div className="space-y-1 max-h-96 overflow-y-auto scrollbar-thin">
          {filtered.map((c, i) => (
            <div key={i} className="flex items-center justify-between p-2.5 rounded-xl hover:bg-calc-bg transition-colors group">
              <div>
                <div className="font-medium text-calc-text text-sm">{c.name}</div>
                <div className="text-[10px] text-calc-text-sec">{c.category}</div>
              </div>
              <div className="text-right">
                <div className="font-mono text-xs text-calc-accent font-bold">{c.symbol}</div>
                <div className="font-mono text-[10px] text-calc-text-sec max-w-[180px] truncate">{c.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
