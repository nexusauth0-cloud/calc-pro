import { useState, useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FiMaximize, FiGrid, FiBox, FiClock, FiActivity, FiThermometer, FiSave, FiZap, FiRepeat, FiSun, FiDroplet, FiCompass, FiDollarSign, FiStar, FiX, FiMove } from 'react-icons/fi';
import { CATEGORIES, convert, getCategoriesWithCustom, addCustomUnit, removeCustomUnit } from './converterCategories';

const ICON_MAP = {
  maximize: FiMaximize, scale: FiBox, grid: FiGrid, flask: FiBox, clock: FiClock,
  activity: FiActivity, thermometer: FiThermometer, save: FiSave, zap: FiZap,
  refresh: FiRepeat, lightbulb: FiSun, droplet: FiDroplet, compass: FiCompass, dollar: FiDollarSign
};

const STORAGE_KEY = 'calc-favorite-conversions';

export default function UnitConverter() {
  const { t } = useTranslation();
  const [categories, setCategories] = useState(() => getCategoriesWithCustom());
  const [category, setCategory] = useState(categories[0]?.id || CATEGORIES[0].id);
  const [fromUnit, setFromUnit] = useState('');
  const [toUnit, setToUnit] = useState('');
  const [fromVal, setFromVal] = useState('1');
  const [toVal, setToVal] = useState('');
  const [rates, setRates] = useState({});
  const [ratesDate, setRatesDate] = useState('');
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customForm, setCustomForm] = useState({ category: 'length', label: '', id: '', formula: '' });
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; }
  });

  const currentCat = categories.find(c => c.id === category);
  const catColor = currentCat?.color || '#3b82f6';

  useEffect(() => {
    if (!fromUnit && currentCat?.units?.length) {
      setFromUnit(currentCat.units[0].id);
      setToUnit(currentCat.units.length > 1 ? currentCat.units[1].id : currentCat.units[0].id);
    }
  }, [category]);

  useEffect(() => {
    if (category === 'currency') fetchRates();
  }, [category]);

  const fetchRates = useCallback(async () => {
    try {
      const cached = localStorage.getItem('calc-currency-rates');
      const cachedDate = localStorage.getItem('calc-currency-date');
      if (cached && cachedDate) {
        setRates(JSON.parse(cached));
        setRatesDate(cachedDate);
      }
      const res = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
      const data = await res.json();
      if (data.rates) {
        const filtered = { usd: 1 };
        for (const [k, v] of Object.entries(data.rates)) {
          filtered[k.toLowerCase()] = v;
        }
        const date = data.date || new Date().toISOString().split('T')[0];
        setRates(filtered);
        setRatesDate(date);
        localStorage.setItem('calc-currency-rates', JSON.stringify(filtered));
        localStorage.setItem('calc-currency-date', date);
      }
    } catch {
      const fallback = { usd: 1, eur: 0.86, gbp: 0.74, jpy: 159, cny: 6.80, inr: 95.8, cad: 1.38, aud: 1.40, chf: 0.78, krw: 1518, brl: 5.01, mxn: 17.28, ngn: 1370, aed: 3.67, sar: 3.75, zar: 16.40, sgd: 1.28, php: 61.69, thb: 32.67, idr: 17739, myr: 3.97, try: 45.68, eur: 0.86, gbp: 0.74 };
      setRates(fallback);
      setRatesDate('cached');
    }
  }, []);

  const userCurrency = useCallback(() => {
    try {
      const locale = navigator.language || 'en-US';
      const parts = new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD' }).resolvedOptions();
      return parts.currency.toLowerCase();
    } catch { return 'usd'; }
  }, []);

  useEffect(() => {
    if (category === 'currency') {
      fetchRates().then(() => {
        const uc = userCurrency();
        if (CATEGORIES.find(c => c.id === 'currency')?.units.find(u => u.id === uc)) {
          setFromUnit(uc);
        }
      });
    }
  }, [category]);

  const handleConvert = useCallback((val, from, to) => {
    if (!from || !to) return;
    const result = convert(category, from, to, val, rates, categories);
    setToVal(result !== '' ? parseFloat(Number(result).toFixed(10)).toString() : '');
  }, [category, rates, categories]);

  useEffect(() => {
    if (fromUnit && toUnit && fromVal !== '') {
      handleConvert(fromVal, fromUnit, toUnit);
    }
  }, [fromVal, fromUnit, toUnit, handleConvert]);

  const swapUnits = useCallback(() => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  }, [fromUnit, toUnit]);

  const addFavorite = useCallback(() => {
    if (!fromUnit || !toUnit) return;
    const fav = { category, from: fromUnit, to: toUnit, label: `${fromUnit} → ${toUnit}` };
    if (!favorites.some(f => f.category === category && f.from === fromUnit && f.to === toUnit)) {
      const updated = [...favorites, fav];
      setFavorites(updated);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    }
  }, [category, fromUnit, toUnit, favorites]);

  const removeFavorite = useCallback((index) => {
    const updated = favorites.filter((_, i) => i !== index);
    setFavorites(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }, [favorites]);

  const loadFavorite = useCallback((fav) => {
    setCategory(fav.category);
    setFromUnit(fav.from);
    setToUnit(fav.to);
  }, []);

  const handleAddCustomUnit = useCallback(() => {
    if (!customForm.label || !customForm.formula) return;
    addCustomUnit({
      category: customForm.category,
      label: customForm.label,
      id: customForm.id || customForm.label.toLowerCase().replace(/\s+/g, '_'),
      formula: customForm.formula
    });
    setCategories(getCategoriesWithCustom());
    setShowCustomForm(false);
    setCustomForm({ category: 'length', label: '', id: '', formula: '' });
  }, [customForm]);

  const handleRemoveCustomUnit = useCallback((id) => {
    removeCustomUnit(id);
    setCategories(getCategoriesWithCustom());
  }, []);

  return (
    <div className="animate-fade-in p-1 max-w-lg mx-auto">
      <div className="flex flex-wrap gap-1.5 mb-3">
        {categories.map(c => {
          const CatIcon = ICON_MAP[c.icon] || FiBox;
          return (
            <button key={c.id} onClick={() => setCategory(c.id)}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                category === c.id ? 'text-white shadow-sm' : 'text-calc-text-sec bg-calc-surface hover:text-calc-text'
              }`}
              style={category === c.id ? { backgroundColor: c.color } : {}}>
              <CatIcon size={14} />
              <span className="hidden sm:inline">{c.label}</span>
            </button>
          );
        })}
      </div>

      {favorites.length > 0 && (
        <div className="mb-3 p-2 bg-calc-surface rounded-xl">
          <div className="text-xs font-medium text-calc-text-sec mb-1.5 flex items-center gap-1"><FiStar size={12} /> {t('convert.favorites')}</div>
          <div className="flex flex-wrap gap-1">
            {favorites.map((fav, i) => (
              <button key={i} onClick={() => loadFavorite(fav)}
                className="flex items-center gap-1 px-2 py-1 text-xs rounded-lg bg-calc-bg text-calc-text hover:bg-calc-accent/10">
                <span>{fav.label}</span>
                <span onClick={(e) => { e.stopPropagation(); removeFavorite(i); }} className="text-calc-del ml-1"><FiX size={12} /></span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="bg-calc-surface rounded-2xl p-4 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-calc-text-sec">{currentCat?.label} {t('convert.title')}</span>
          <div className="flex gap-2">
            <button onClick={() => setShowCustomForm(!showCustomForm)}
              className="text-calc-primary text-xs hover:underline">{t('customUnits.add')}</button>
            <button onClick={addFavorite} className="text-calc-accent hover:scale-110 transition-transform"><FiStar size={16} /></button>
          </div>
        </div>

        {showCustomForm && (
          <div className="p-3 bg-calc-bg rounded-xl space-y-2 animate-slide-up">
            <h3 className="text-xs font-bold text-calc-text">{t('customUnits.add')}</h3>
            <select value={customForm.category} onChange={e => setCustomForm(p => ({...p, category: e.target.value}))}
              className="w-full bg-calc-surface text-calc-text px-2 py-1.5 rounded-lg text-xs outline-none">
              {CATEGORIES.filter(c => c.id !== 'temperature' && c.id !== 'currency').map(c => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </select>
            <input value={customForm.label} onChange={e => setCustomForm(p => ({...p, label: e.target.value}))}
              placeholder={t('customUnits.unitName')}
              className="w-full bg-calc-surface text-calc-text px-2 py-1.5 rounded-lg text-xs outline-none" />
            <input value={customForm.id} onChange={e => setCustomForm(p => ({...p, id: e.target.value}))}
              placeholder={t('customUnits.unitId')}
              className="w-full bg-calc-surface text-calc-text px-2 py-1.5 rounded-lg text-xs outline-none" />
            <input value={customForm.formula} onChange={e => setCustomForm(p => ({...p, formula: e.target.value}))}
              placeholder={t('customUnits.formulaHint')}
              className="w-full bg-calc-surface text-calc-text px-2 py-1.5 rounded-lg text-xs font-mono outline-none" />
            <button onClick={handleAddCustomUnit}
              className="w-full py-2 bg-calc-eq text-white rounded-lg text-xs font-bold hover:brightness-110">+ {t('customUnits.add')}</button>
          </div>
        )}

        <div className="space-y-3">
          <div>
            <select value={fromUnit} onChange={e => setFromUnit(e.target.value)}
              className="w-full bg-calc-bg text-calc-text px-3 py-2.5 rounded-xl text-sm outline-none focus:ring-1"
              style={{ borderColor: catColor, borderWidth: 1 }}>
              {currentCat?.units.map(u => (
                <option key={u.id} value={u.id}>{u.label} ({u.id}){u.custom ? ' ★' : ''}</option>
              ))}
            </select>
            <input type="number" value={fromVal} onChange={e => setFromVal(e.target.value)}
              className="w-full bg-transparent text-calc-text text-2xl font-bold mt-1 outline-none" placeholder="0" />
          </div>

          <div className="flex justify-center">
            <button onClick={swapUnits}
              className="w-10 h-10 rounded-full bg-calc-bg flex items-center justify-center hover:bg-calc-accent/10 transition-colors"><FiMove size={18} /></button>
          </div>

          <div>
            <select value={toUnit} onChange={e => setToUnit(e.target.value)}
              className="w-full bg-calc-bg text-calc-text px-3 py-2.5 rounded-xl text-sm outline-none focus:ring-1"
              style={{ borderColor: catColor, borderWidth: 1 }}>
              {currentCat?.units.map(u => (
                <option key={u.id} value={u.id}>{u.label} ({u.id}){u.custom ? ' ★' : ''}</option>
              ))}
            </select>
            <div className="w-full bg-transparent text-calc-accent text-2xl font-bold mt-1 outline-none">{toVal || '0'}</div>
          </div>
        </div>

        {category === 'currency' && ratesDate && (
          <div className="text-[10px] text-calc-text-sec text-right">{t('convert.rates')}: {ratesDate}</div>
        )}
      </div>
    </div>
  );
}
