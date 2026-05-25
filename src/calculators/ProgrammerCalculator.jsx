import { useState, useCallback, useEffect } from 'react';
import { useCalculator } from '../contexts/CalculatorContext';
import { useHistory } from '../contexts/HistoryContext';
import Display from '../components/Display';
import Button from '../components/Button';
import ModeSwitcher from '../components/ModeSwitcher';

const BASES = [
  { key: 'hex', label: 'HEX', radix: 16 },
  { key: 'dec', label: 'DEC', radix: 10 },
  { key: 'oct', label: 'OCT', radix: 8 },
  { key: 'bin', label: 'BIN', radix: 2 },
];

export default function ProgrammerCalculator() {
  const { base, setBase } = useCalculator();
  const { addEntry } = useHistory();
  const [display, setDisplay] = useState('0');
  const [decValue, setDecValue] = useState(0);

  const currentRadix = BASES.find(b => b.key === base)?.radix || 10;

  const updateFromDec = useCallback((val) => {
    if (isNaN(val) || !isFinite(val)) { setDisplay('Error'); return; }
    val = Math.floor(Math.abs(val));
    setDecValue(val);
    setDisplay(val.toString(currentRadix).toUpperCase());
  }, [currentRadix]);

  const appendDigit = useCallback((digit) => {
    const radixDigit = parseInt(digit, currentRadix);
    if (isNaN(radixDigit)) return;
    const newVal = decValue * currentRadix + radixDigit;
    updateFromDec(newVal);
  }, [decValue, currentRadix, updateFromDec]);

  const clear = useCallback(() => {
    setDisplay('0');
    setDecValue(0);
  }, []);

  const backspace = useCallback(() => {
    const s = display.length > 1 ? display.slice(0, -1) : '0';
    setDisplay(s);
    setDecValue(parseInt(s, currentRadix) || 0);
  }, [display, currentRadix]);

  const bitOp = useCallback((op) => {
    const val = parseInt(prompt('Enter value:', '0') || '0', 10);
    if (isNaN(val)) return;
    let result;
    switch (op) {
      case 'AND': result = decValue & val; break;
      case 'OR': result = decValue | val; break;
      case 'XOR': result = decValue ^ val; break;
      case 'LSH': result = decValue << val; break;
      case 'RSH': result = decValue >> val; break;
      default: return;
    }
    updateFromDec(result);
    addEntry({ expression: `${decValue} ${op} ${val}`, result: String(result) });
  }, [decValue, updateFromDec, addEntry]);

  const unaryOp = useCallback((op) => {
    let result;
    switch (op) {
      case 'NOT': result = ~decValue; break;
      case '2s': result = (~decValue + 1) >>> 0; break;
      default: return;
    }
    updateFromDec(result);
  }, [decValue, updateFromDec]);

  const hexDigits = ['0','1','2','3','4','5','6','7','8','9','A','B','C','D','E','F'];
  const validDigits = hexDigits.slice(0, currentRadix);

  return (
    <div className="animate-fade-in">
      <ModeSwitcher />

      <div className="bg-calc-surface rounded-2xl p-4 mb-3 shadow-inner min-h-[70px]">
        <div className="text-right text-3xl font-bold text-calc-text font-mono tracking-wider">
          {display}
        </div>
        <div className="text-right text-sm text-calc-text-sec mt-1 font-mono">
          Dec: {decValue}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1.5 mb-2">
        {BASES.map(b => (
          <button
            key={b.key}
            onClick={() => setBase(b.key)}
            className={`py-2 rounded-lg text-xs font-bold transition-all ${
              base === b.key
                ? 'bg-calc-accent/20 text-calc-accent ring-1 ring-calc-accent'
                : 'bg-calc-surface text-calc-text-sec hover:text-calc-text'
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-1.5 md:gap-2">
        <Button variant="del" label="AC" onClick={clear} />
        <Button variant="del" label="⌫" onClick={backspace} />
        <Button variant="func" label="NOT" onClick={() => unaryOp('NOT')} />
        <Button variant="func" label="2's" onClick={() => unaryOp('2s')} />

        {validDigits.slice(0, 4).map(d => (
          <Button key={d} label={d} onClick={() => appendDigit(d)} />
        ))}
        <Button variant="func" label="AND" onClick={() => bitOp('AND')} />

        {validDigits.slice(4, 8).map(d => (
          <Button key={d} label={d} onClick={() => appendDigit(d)} />
        ))}
        <Button variant="func" label="OR" onClick={() => bitOp('OR')} />

        {validDigits.slice(8, 12).map(d => (
          <Button key={d} label={d} onClick={() => appendDigit(d)} />
        ))}
        <Button variant="func" label="XOR" onClick={() => bitOp('XOR')} />

        {validDigits.slice(12, 16).map(d => (
          <Button key={d} label={d} onClick={() => appendDigit(d)} />
        ))}
        <Button variant="func" label="LSH" onClick={() => bitOp('LSH')} />

        <Button label="=" onClick={() => {}} />
        <Button variant="func" label="RSH" onClick={() => bitOp('RSH')} />
      </div>
    </div>
  );
}
