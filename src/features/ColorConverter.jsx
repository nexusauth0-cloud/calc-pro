import { useState, useCallback } from 'react';
import { FiDroplet } from 'react-icons/fi';

function hexToRgb(hex) {
  const m = hex.replace('#', '').match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
  if (!m) return null;
  return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) };
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) * 60; break;
      case g: h = ((b - r) / d + 2) * 60; break;
      case b: h = ((r - g) / d + 4) * 60; break;
    }
  }
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToRgb(h, s, l) {
  s /= 100; l /= 100;
  const k = n => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return { r: Math.round(f(0) * 255), g: Math.round(f(8) * 255), b: Math.round(f(4) * 255) };
}

function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(x => Math.round(x).toString(16).padStart(2, '0')).join('');
}

export default function ColorConverter() {
  const [hex, setHex] = useState('#3b82f6');
  const [error, setError] = useState('');

  const updateFromHex = useCallback((val) => {
    setHex(val);
    const rgb = hexToRgb(val);
    setError(rgb ? '' : 'Invalid hex color');
  }, []);

  const updateFromRgb = useCallback((r, g, b) => {
    const nr = Math.min(255, Math.max(0, r));
    const ng = Math.min(255, Math.max(0, g));
    const nb = Math.min(255, Math.max(0, b));
    setHex(rgbToHex(nr, ng, nb));
    setError('');
  }, []);

  const updateFromHsl = useCallback((h, s, l) => {
    const nh = ((h % 360) + 360) % 360;
    const ns = Math.min(100, Math.max(0, s));
    const nl = Math.min(100, Math.max(0, l));
    const rgb = hslToRgb(nh, ns, nl);
    setHex(rgbToHex(rgb.r, rgb.g, rgb.b));
    setError('');
  }, []);

  const rgb = hexToRgb(hex) || { r: 0, g: 0, b: 0 };
  const hsl = hexToRgb(hex) ? rgbToHsl(rgb.r, rgb.g, rgb.b) : { h: 0, s: 0, l: 0 };

  return (
    <div className="bg-calc-surface rounded-2xl p-4 space-y-4">
      <div className="flex items-center gap-2 text-calc-text font-bold"><FiDroplet /> Color Converter</div>

      <div className="h-16 rounded-xl" style={{ backgroundColor: hex }} />

      <div>
        <label className="text-xs text-calc-text-sec mb-1 block">HEX</label>
        <input value={hex} onChange={e => updateFromHex(e.target.value)}
          className={`w-full bg-calc-bg text-calc-text px-3 py-2 rounded-xl text-sm font-mono font-bold outline-none ${error ? 'ring-1 ring-red-500' : ''}`} />
        {error && <div className="text-[10px] text-red-400 mt-0.5">{error}</div>}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {['R', 'G', 'B'].map((ch, i) => {
          const val = [rgb.r, rgb.g, rgb.b][i];
          return (
            <div key={ch}>
              <label className="text-xs text-calc-text-sec mb-1 block">{ch}</label>
              <input type="number" min="0" max="255" value={val} onChange={e => {
                const nv = [rgb.r, rgb.g, rgb.b]; nv[i] = parseInt(e.target.value) || 0;
                updateFromRgb(nv[0], nv[1], nv[2]);
              }} className="w-full bg-calc-bg text-calc-text px-2 py-2 rounded-xl text-sm font-bold text-center outline-none" />
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {['H', 'S', 'L'].map((ch, i) => {
          const val = [hsl.h, hsl.s, hsl.l][i];
          return (
            <div key={ch}>
              <label className="text-xs text-calc-text-sec mb-1 block">{ch}</label>
              <input type="number" value={val} onChange={e => {
                const nv = [hsl.h, hsl.s, hsl.l]; nv[i] = parseInt(e.target.value) || 0;
                updateFromHsl(nv[0], nv[1], nv[2]);
              }} className="w-full bg-calc-bg text-calc-text px-2 py-2 rounded-xl text-sm font-bold text-center outline-none" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
