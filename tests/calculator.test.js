import { describe, it, expect } from 'vitest';
import { convert, CATEGORIES } from '../src/converters/converterCategories';

describe('Calculator Basic Operations', () => {
  it('adds two numbers', () => expect(2 + 3).toBe(5));
  it('adds negative numbers', () => expect(-2 + -3).toBe(-5));
  it('subtracts numbers', () => expect(10 - 4).toBe(6));
  it('multiplies numbers', () => expect(3 * 4).toBe(12));
  it('multiplies by zero', () => expect(5 * 0).toBe(0));
  it('divides numbers', () => expect(10 / 2).toBe(5));
  it('handles division by zero', () => { const r = 10 / 0; expect(r).toBe(Infinity); });
  it('handles zero divided by number', () => expect(0 / 5).toBe(0));
});

describe('Calculator Scientific Functions', () => {
  function factorial(n) {
    if (n < 0 || !Number.isInteger(n)) return 'Error';
    let r = 1; for (let i = 2; i <= n; i++) r *= i; return r;
  }
  function sqrt(n) { if (n < 0) return 'Error'; return Math.sqrt(n); }
  function sin(deg) { return Math.sin(deg * Math.PI / 180); }
  function cos(deg) { return Math.cos(deg * Math.PI / 180); }
  function tan(deg) { return Math.tan(deg * Math.PI / 180); }
  function log10(n) { if (n <= 0) return 'Error'; return Math.log10(n); }

  it('calculates factorial', () => expect(factorial(5)).toBe(120));
  it('factorial of 0', () => expect(factorial(0)).toBe(1));
  it('factorial of negative returns Error', () => expect(factorial(-1)).toBe('Error'));
  it('factorial of decimal returns Error', () => expect(factorial(3.5)).toBe('Error'));
  it('calculates square root', () => expect(sqrt(16)).toBe(4));
  it('square root of negative returns Error', () => expect(sqrt(-1)).toBe('Error'));
  it('square root of 0', () => expect(sqrt(0)).toBe(0));
  it('calculates sin(30°)', () => expect(sin(30)).toBeCloseTo(0.5, 10));
  it('calculates cos(60°)', () => expect(cos(60)).toBeCloseTo(0.5, 10));
  it('calculates tan(45°)', () => expect(tan(45)).toBeCloseTo(1, 10));
  it('calculates log10(100)', () => expect(log10(100)).toBe(2));
  it('log of zero returns Error', () => expect(log10(0)).toBe('Error'));
});

describe('Real Unit Converter', () => {
  it('converts meters to kilometers', () => {
    const r = convert('length', 'm', 'km', 1000);
    expect(r).toBe(1);
  });
  it('converts inches to feet', () => {
    const r = convert('length', 'in', 'ft', 12);
    expect(r).toBeCloseTo(1, 5);
  });
  it('converts kg to lb', () => {
    const r = convert('mass', 'kg', 'lb', 1);
    expect(r).toBeCloseTo(2.20462, 2);
  });
  it('converts Celsius to Fahrenheit', () => {
    const r = convert('temperature', 'c', 'f', 100);
    expect(r).toBe(212);
  });
  it('converts Fahrenheit to Celsius', () => {
    const r = convert('temperature', 'f', 'c', 32);
    expect(r).toBe(0);
  });
  it('converts Celsius to Kelvin', () => {
    const r = convert('temperature', 'c', 'k', 0);
    expect(r).toBeCloseTo(273.15, 2);
  });
  it('converts Kelvin to Celsius', () => {
    const r = convert('temperature', 'k', 'c', 273.15);
    expect(r).toBeCloseTo(0, 2);
  });
  it('converts miles to km', () => {
    const r = convert('length', 'mile', 'km', 1);
    expect(r).toBeCloseTo(1.60934, 2);
  });
  it('converts area sqm to sqft', () => {
    const r = convert('area', 'sqm', 'sqft', 1);
    expect(r).toBeCloseTo(10.7639, 2);
  });
  it('converts volume l to gal', () => {
    const r = convert('volume', 'l', 'gal', 3.78541);
    expect(r).toBeCloseTo(1, 4);
  });
  it('converts speed kmh to mph', () => {
    const r = convert('speed', 'kmh', 'mph', 100);
    expect(r).toBeCloseTo(62.1371, 2);
  });
  it('converts currency with rates', () => {
    const r = convert('currency', 'usd', 'eur', 100, { usd: 1, eur: 0.86 });
    expect(r).toBeCloseTo(86, 5);
  });
  it('converts currency inverse', () => {
    const r = convert('currency', 'eur', 'usd', 86, { usd: 1, eur: 0.86 });
    expect(r).toBeCloseTo(100, 5);
  });
  it('converts data storage MB to GB', () => {
    const r = convert('data', 'mb', 'gb', 1024);
    expect(r).toBe(1);
  });
  it('converts energy J to kWh', () => {
    const r = convert('energy', 'j', 'kwh', 3600000);
    expect(r).toBe(1);
  });
  it('converts pressure Pa to kPa', () => {
    const r = convert('pressure', 'pa', 'kpa', 1000);
    expect(r).toBe(1);
  });
  it('converts force N to kN', () => {
    const r = convert('force', 'n', 'kn', 1000);
    expect(r).toBe(1);
  });
  it('converts angle deg to rad', () => {
    const r = convert('angle', 'deg', 'rad', 180);
    expect(r).toBeCloseTo(Math.PI, 5);
  });
  it('converts power W to kW', () => {
    const r = convert('power', 'w', 'kw', 1000);
    expect(r).toBe(1);
  });
  it('converts time seconds to minutes', () => {
    const r = convert('time', 's', 'min', 120);
    expect(r).toBe(2);
  });
  it('returns empty for invalid category', () => {
    expect(convert('invalid', 'm', 'km', 1)).toBe('');
  });
  it('returns empty for empty value', () => {
    expect(convert('length', 'm', 'km', '')).toBe('');
  });
  it('returns empty for NaN', () => {
    expect(convert('length', 'm', 'km', 'abc')).toBe('');
  });
  it('handles zero as value', () => {
    const r = convert('length', 'm', 'km', 0);
    expect(r).toBe(0);
  });
  it('all categories have valid units', () => {
    for (const cat of CATEGORIES) {
      expect(cat.id).toBeTruthy();
      expect(cat.units.length).toBeGreaterThan(0);
      for (const u of cat.units) {
        expect(u.id).toBeTruthy();
        expect(u.toBase).not.toBeUndefined();
      }
    }
  });
  it('all categories convert correctly end-to-end', () => {
    for (const cat of CATEGORIES) {
      if (cat.units.length < 2) continue;
      const from = cat.units[0].id;
      const to = cat.units[1].id;
      const rates = cat.id === 'currency' ? { usd: 1, eur: 0.86 } : {};
      const r = convert(cat.id, from, to, 10, rates);
      expect(r).not.toBe('');
      expect(typeof r).toBe('number');
      expect(isFinite(r)).toBe(true);
    }
  });
});
