import { useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useCalculator } from '../contexts/CalculatorContext';
import { useHistory } from '../contexts/HistoryContext';
import Display from '../components/Display';
import Button from '../components/Button';
import ModeSwitcher from '../components/ModeSwitcher';

const funcs = [
  { row: 1, items: [
    { label: 'x²', fn: 'square', variant: 'func' },
    { label: 'x³', fn: 'cube', variant: 'func' },
    { label: 'xʸ', fn: 'pow', variant: 'func', op: '^' },
    { label: 'eˣ', fn: 'exp', variant: 'func' },
  ]},
  { row: 2, items: [
    { label: '√', fn: 'sqrt', variant: 'func' },
    { label: '∛', fn: 'cbrt', variant: 'func' },
    { label: '10ˣ', fn: 'tenpow', variant: 'func', op: '10^' },
    { label: 'log', fn: 'log', variant: 'func' },
  ]},
  { row: 3, items: [
    { label: 'sin', fn: 'sin', variant: 'func' },
    { label: 'cos', fn: 'cos', variant: 'func' },
    { label: 'tan', fn: 'tan', variant: 'func' },
    { label: 'ln', fn: 'ln', variant: 'func' },
  ]},
  { row: 4, items: [
    { label: 'sin⁻¹', fn: 'asin', variant: 'func' },
    { label: 'cos⁻¹', fn: 'acos', variant: 'func' },
    { label: 'tan⁻¹', fn: 'atan', variant: 'func' },
    { label: 'x!', fn: 'factorial', variant: 'func' },
  ]},
  { row: 5, items: [
    { label: '1/x', fn: 'reciprocal', variant: 'func' },
    { label: '|x|', fn: 'abs', variant: 'func' },
    { label: 'π', fn: 'pi', variant: 'accent', constant: 'pi' },
    { label: 'e', fn: 'e', variant: 'accent', constant: 'e' },
  ]},
];

export default function ScientificCalculator() {
  const { t } = useTranslation();
  const { display, expression, append, clear, backspace, calculate, applyFunction, insertConstant, angleMode, setAngleMode } = useCalculator();
  const { addEntry } = useHistory();

  const handleCalculate = useCallback(() => {
    const result = calculate();
    if (result) addEntry(result);
  }, [calculate, addEntry]);

  const handleFunc = useCallback((item) => {
    if (item.constant) {
      insertConstant(item.constant);
    } else if (item.op) {
      append(` ${item.op} `);
    } else {
      applyFunction(item.fn);
    }
  }, [insertConstant, append, applyFunction]);

  const longPressRef = useRef(null);
  const startLongPress = useCallback((fn) => { fn(); longPressRef.current = setInterval(fn, 100); }, []);
  const stopLongPress = useCallback(() => { if (longPressRef.current) { clearInterval(longPressRef.current); longPressRef.current = null; } }, []);

  return (
    <div className="animate-fade-in">
      <ModeSwitcher />
      <Display value={display} expression={expression} />

      <div className="flex items-center gap-2 mb-2 px-1">
        <span className="text-xs text-calc-text-sec">{t('calc.angle')}:</span>
        <button
          onClick={() => setAngleMode(angleMode === 'deg' ? 'rad' : 'deg')}
          className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
            angleMode === 'deg' ? 'bg-calc-accent/20 text-calc-accent' : 'bg-calc-func/20 text-calc-func'
          }`}
        >
          {angleMode.toUpperCase()}
        </button>
      </div>

      {funcs.map(group => (
        <div key={group.row} className="grid grid-cols-4 gap-1.5 md:gap-2 mb-1.5">
          {group.items.map((item, i) => (
            <Button key={i} variant={item.variant} label={item.label} onClick={() => handleFunc(item)} />
          ))}
        </div>
      ))}

      <div className="grid grid-cols-4 gap-1.5 md:gap-2 mt-2">
        <Button variant="del" label="AC" onClick={clear} />
        <div className="contents" onMouseDown={() => startLongPress(backspace)} onMouseUp={stopLongPress} onMouseLeave={stopLongPress}
          onTouchStart={() => startLongPress(backspace)} onTouchEnd={stopLongPress} onTouchCancel={stopLongPress}>
          <Button variant="del" label="⌫" onClick={backspace} />
        </div>
        <Button variant="op" label="(" onClick={() => append('(')} />
        <Button variant="op" label=")" onClick={() => append(')')} />

        <Button label="7" onClick={() => append('7')} />
        <Button label="8" onClick={() => append('8')} />
        <Button label="9" onClick={() => append('9')} />
        <Button variant="op" label="÷" onClick={() => append(' ÷ ')} />

        <Button label="4" onClick={() => append('4')} />
        <Button label="5" onClick={() => append('5')} />
        <Button label="6" onClick={() => append('6')} />
        <Button variant="op" label="×" onClick={() => append(' × ')} />

        <Button label="1" onClick={() => append('1')} />
        <Button label="2" onClick={() => append('2')} />
        <Button label="3" onClick={() => append('3')} />
        <Button variant="op" label="-" onClick={() => append(' - ')} />

        <Button wide label="0" onClick={() => append('0')} />
        <Button label="." onClick={() => append('.')} />
        <Button variant="eq" label="=" onClick={handleCalculate} />
      </div>
    </div>
  );
}
