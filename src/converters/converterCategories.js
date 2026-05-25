export const CATEGORIES = [
  {
    id: 'length', label: 'Length', icon: 'maximize', color: '#3b82f6',
    units: [
      { id: 'm', label: 'Meter', toBase: 1 },
      { id: 'km', label: 'Kilometer', toBase: 1000 },
      { id: 'cm', label: 'Centimeter', toBase: 0.01 },
      { id: 'mm', label: 'Millimeter', toBase: 0.001 },
      { id: 'um', label: 'Micrometer', toBase: 0.000001 },
      { id: 'nm', label: 'Nanometer', toBase: 1e-9 },
      { id: 'mile', label: 'Mile', toBase: 1609.344 },
      { id: 'yard', label: 'Yard', toBase: 0.9144 },
      { id: 'ft', label: 'Foot', toBase: 0.3048 },
      { id: 'in', label: 'Inch', toBase: 0.0254 },
      { id: 'nmi', label: 'Nautical Mile', toBase: 1852 },
    ]
  },
  {
    id: 'mass', label: 'Mass', icon: 'scale', color: '#10b981',
    units: [
      { id: 'kg', label: 'Kilogram', toBase: 1 },
      { id: 'g', label: 'Gram', toBase: 0.001 },
      { id: 'mg', label: 'Milligram', toBase: 0.000001 },
      { id: 't', label: 'Tonne', toBase: 1000 },
      { id: 'lb', label: 'Pound', toBase: 0.453592 },
      { id: 'oz', label: 'Ounce', toBase: 0.0283495 },
      { id: 'st', label: 'Stone', toBase: 6.35029 },
      { id: 'ug', label: 'Microgram', toBase: 1e-9 },
    ]
  },
  {
    id: 'area', label: 'Area', icon: 'grid', color: '#f59e0b',
    units: [
      { id: 'sqm', label: 'Square Meter', toBase: 1 },
      { id: 'sqkm', label: 'Square Kilometer', toBase: 1000000 },
      { id: 'sqft', label: 'Square Foot', toBase: 0.092903 },
      { id: 'sqin', label: 'Square Inch', toBase: 0.00064516 },
      { id: 'ha', label: 'Hectare', toBase: 10000 },
      { id: 'acre', label: 'Acre', toBase: 4046.86 },
      { id: 'sqmi', label: 'Square Mile', toBase: 2589988 },
      { id: 'sqyd', label: 'Square Yard', toBase: 0.836127 },
    ]
  },
  {
    id: 'volume', label: 'Volume', icon: 'flask', color: '#8b5cf6',
    units: [
      { id: 'l', label: 'Liter', toBase: 1 },
      { id: 'ml', label: 'Milliliter', toBase: 0.001 },
      { id: 'gal', label: 'Gallon (US)', toBase: 3.78541 },
      { id: 'qt', label: 'Quart', toBase: 0.946353 },
      { id: 'pt', label: 'Pint', toBase: 0.473176 },
      { id: 'cup', label: 'Cup', toBase: 0.236588 },
      { id: 'floz', label: 'Fluid Ounce', toBase: 0.0295735 },
      { id: 'tbsp', label: 'Tablespoon', toBase: 0.0147868 },
      { id: 'tsp', label: 'Teaspoon', toBase: 0.00492892 },
      { id: 'cuft', label: 'Cubic Foot', toBase: 28.3168 },
      { id: 'cum', label: 'Cubic Meter', toBase: 1000 },
    ]
  },
  {
    id: 'time', label: 'Time', icon: 'clock', color: '#ef4444',
    units: [
      { id: 's', label: 'Second', toBase: 1 },
      { id: 'ms', label: 'Millisecond', toBase: 0.001 },
      { id: 'min', label: 'Minute', toBase: 60 },
      { id: 'h', label: 'Hour', toBase: 3600 },
      { id: 'd', label: 'Day', toBase: 86400 },
      { id: 'wk', label: 'Week', toBase: 604800 },
      { id: 'mo', label: 'Month (30d)', toBase: 2592000 },
      { id: 'yr', label: 'Year (365d)', toBase: 31536000 },
    ]
  },
  {
    id: 'speed', label: 'Speed', icon: 'activity', color: '#06b6d4',
    units: [
      { id: 'ms', label: 'Meter/sec', toBase: 1 },
      { id: 'kmh', label: 'km/h', toBase: 0.277778 },
      { id: 'mph', label: 'Miles/h', toBase: 0.44704 },
      { id: 'knot', label: 'Knot', toBase: 0.514444 },
      { id: 'ft_s', label: 'ft/sec', toBase: 0.3048 },
      { id: 'c', label: 'Speed of Light', toBase: 299792458 },
      { id: 'mach', label: 'Mach (20°C)', toBase: 343 },
    ]
  },
  {
    id: 'temperature', label: 'Temperature', icon: 'thermometer', color: '#f97316',
    units: [
      { id: 'c', label: 'Celsius', toBase: 'c' },
      { id: 'f', label: 'Fahrenheit', toBase: 'f' },
      { id: 'k', label: 'Kelvin', toBase: 'k' },
    ]
  },
  {
    id: 'data', label: 'Data Storage', icon: 'save', color: '#14b8a6',
    units: [
      { id: 'b', label: 'Byte', toBase: 1 },
      { id: 'kb', label: 'Kilobyte', toBase: 1024 },
      { id: 'mb', label: 'Megabyte', toBase: 1048576 },
      { id: 'gb', label: 'Gigabyte', toBase: 1073741824 },
      { id: 'tb', label: 'Terabyte', toBase: 1099511627776 },
      { id: 'pb', label: 'Petabyte', toBase: 1125899906842624 },
      { id: 'bit', label: 'Bit', toBase: 0.125 },
      { id: 'kbit', label: 'Kilobit', toBase: 128 },
      { id: 'mbit', label: 'Megabit', toBase: 131072 },
      { id: 'gbit', label: 'Gigabit', toBase: 134217728 },
    ]
  },
  {
    id: 'energy', label: 'Energy', icon: 'zap', color: '#fbbf24',
    units: [
      { id: 'j', label: 'Joule', toBase: 1 },
      { id: 'kj', label: 'Kilojoule', toBase: 1000 },
      { id: 'cal', label: 'Calorie', toBase: 4.184 },
      { id: 'kcal', label: 'Kilocalorie', toBase: 4184 },
      { id: 'wh', label: 'Watt-hour', toBase: 3600 },
      { id: 'kwh', label: 'Kilowatt-hour', toBase: 3600000 },
      { id: 'ev', label: 'Electronvolt', toBase: 1.602e-19 },
      { id: 'btu', label: 'BTU', toBase: 1055.06 },
    ]
  },
  {
    id: 'pressure', label: 'Pressure', icon: 'refresh', color: '#a855f7',
    units: [
      { id: 'pa', label: 'Pascal', toBase: 1 },
      { id: 'kpa', label: 'Kilopascal', toBase: 1000 },
      { id: 'mpa', label: 'Megapascal', toBase: 1000000 },
      { id: 'bar', label: 'Bar', toBase: 100000 },
      { id: 'psi', label: 'PSI', toBase: 6894.76 },
      { id: 'atm', label: 'Atmosphere', toBase: 101325 },
      { id: 'mmhg', label: 'mmHg', toBase: 133.322 },
      { id: 'torr', label: 'Torr', toBase: 133.322 },
    ]
  },
  {
    id: 'power', label: 'Power', icon: 'lightbulb', color: '#eab308',
    units: [
      { id: 'w', label: 'Watt', toBase: 1 },
      { id: 'kw', label: 'Kilowatt', toBase: 1000 },
      { id: 'mw', label: 'Megawatt', toBase: 1000000 },
      { id: 'gw', label: 'Gigawatt', toBase: 1000000000 },
      { id: 'hp', label: 'Horsepower', toBase: 745.7 },
      { id: 'btu_h', label: 'BTU/hour', toBase: 0.293071 },
    ]
  },
  {
    id: 'force', label: 'Force', icon: 'activity', color: '#ec4899',
    units: [
      { id: 'n', label: 'Newton', toBase: 1 },
      { id: 'kn', label: 'Kilonewton', toBase: 1000 },
      { id: 'lbf', label: 'Pound-force', toBase: 4.44822 },
      { id: 'dyn', label: 'Dyne', toBase: 0.00001 },
      { id: 'kgf', label: 'Kilogram-force', toBase: 9.80665 },
    ]
  },
  {
    id: 'angle', label: 'Angle', icon: 'compass', color: '#22c55e',
    units: [
      { id: 'deg', label: 'Degree', toBase: 1 },
      { id: 'rad', label: 'Radian', toBase: 57.2958 },
      { id: 'grad', label: 'Gradian', toBase: 0.9 },
      { id: 'arcmin', label: 'Arcminute', toBase: 1 / 60 },
      { id: 'arcsec', label: 'Arcsecond', toBase: 1 / 3600 },
      { id: 'turn', label: 'Turn', toBase: 360 },
    ]
  },
  {
    id: 'currency', label: 'Currency', icon: 'dollar', color: '#22d3ee',
    units: [
      { id: 'usd', label: 'US Dollar', toBase: 1 },
      { id: 'eur', label: 'Euro', toBase: 'rate' },
      { id: 'gbp', label: 'British Pound', toBase: 'rate' },
      { id: 'jpy', label: 'Japanese Yen', toBase: 'rate' },
      { id: 'cny', label: 'Chinese Yuan', toBase: 'rate' },
      { id: 'inr', label: 'Indian Rupee', toBase: 'rate' },
      { id: 'ngn', label: 'Nigerian Naira', toBase: 'rate' },
      { id: 'cad', label: 'Canadian Dollar', toBase: 'rate' },
      { id: 'aud', label: 'Australian Dollar', toBase: 'rate' },
      { id: 'chf', label: 'Swiss Franc', toBase: 'rate' },
      { id: 'krw', label: 'South Korean Won', toBase: 'rate' },
      { id: 'brl', label: 'Brazilian Real', toBase: 'rate' },
      { id: 'mxn', label: 'Mexican Peso', toBase: 'rate' },
      { id: 'aed', label: 'UAE Dirham', toBase: 'rate' },
      { id: 'sar', label: 'Saudi Riyal', toBase: 'rate' },
      { id: 'zar', label: 'South African Rand', toBase: 'rate' },
      { id: 'sgd', label: 'Singapore Dollar', toBase: 'rate' },
      { id: 'php', label: 'Philippine Peso', toBase: 'rate' },
      { id: 'thb', label: 'Thai Baht', toBase: 'rate' },
      { id: 'idr', label: 'Indonesian Rupiah', toBase: 'rate' },
      { id: 'myr', label: 'Malaysian Ringgit', toBase: 'rate' },
      { id: 'try', label: 'Turkish Lira', toBase: 'rate' },
    ]
  }
];

function evalFormula(formula, x) {
  try {
    const fn = new Function('x', `"use strict"; return (${formula});`);
    const r = fn(x);
    return typeof r === 'number' && isFinite(r) ? r : null;
  } catch { return null; }
}

function getToBase(from, rates = {}) {
  if (from.toBase === 'c' || from.toBase === 'f' || from.toBase === 'k') return from.toBase;
  if (from.toBase === 'rate') return rates[from.id] || 1;
  if (from.toBase?.custom) return { custom: true, formula: from.toBase.formula };
  return from.toBase || 1;
}

export function convert(category, fromUnit, toUnit, value, rates = {}, categories = CATEGORIES) {
  if (value === '' || isNaN(value)) return '';

  const cat = categories.find(c => c.id === category);
  if (!cat) return '';

  const from = cat.units.find(u => u.id === fromUnit);
  const to = cat.units.find(u => u.id === toUnit);
  if (!from || !to) return '';

  const val = parseFloat(value);

  if (category === 'temperature') {
    return convertTemperature(fromUnit, toUnit, val);
  }

  const fromBase = getToBase(from, rates);
  const toBase = getToBase(to, rates);

  if (category === 'currency') {
    const baseVal = val / fromBase;
    return baseVal * toBase;
  }

  if (fromBase?.custom) {
    const base = evalFormula(fromBase.formula, val);
    if (base === null) return '';
    const inv = toBase?.custom ? 1 : (toBase || 1);
    return base / (toBase?.custom ? 1 : toBase || 1);
  }

  if (toBase?.custom) {
    const baseVal = val * (from.toBase || 1);
    const full = evalFormula(toBase.formula, baseVal);
    if (full === null) return '';
    return full;
  }

  const baseVal = val * (from.toBase || 1);
  return baseVal / (to.toBase || 1);
}

function convertTemperature(from, to, val) {
  let celsius;
  switch (from) {
    case 'c': celsius = val; break;
    case 'f': celsius = (val - 32) * 5 / 9; break;
    case 'k': celsius = val - 273.15; break;
    default: return val;
  }
  switch (to) {
    case 'c': return celsius;
    case 'f': return celsius * 9 / 5 + 32;
    case 'k': return celsius + 273.15;
    default: return celsius;
  }
}

const CUSTOM_UNITS_KEY = 'calc-custom-units';

export function getCustomUnits() {
  try {
    return JSON.parse(localStorage.getItem(CUSTOM_UNITS_KEY) || '[]');
  } catch { return []; }
}

export function addCustomUnit(unit) {
  const units = getCustomUnits();
  units.push({ ...unit, id: unit.id.toLowerCase().replace(/\s+/g, '_'), createdAt: Date.now() });
  localStorage.setItem(CUSTOM_UNITS_KEY, JSON.stringify(units));
  return units;
}

export function removeCustomUnit(id) {
  const units = getCustomUnits().filter(u => u.id !== id);
  localStorage.setItem(CUSTOM_UNITS_KEY, JSON.stringify(units));
  return units;
}

export function getCategoriesWithCustom() {
  const categories = JSON.parse(JSON.stringify(CATEGORIES));
  const custom = getCustomUnits();
  for (const unit of custom) {
    const cat = categories.find(c => c.id === unit.category);
    if (cat && !cat.units.find(u => u.id === unit.id)) {
      cat.units.push({ id: unit.id, label: unit.label, toBase: { custom: true, formula: unit.formula }, custom: true });
    }
  }
  return categories;
}
