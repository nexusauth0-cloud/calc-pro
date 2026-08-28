import { createContext, useContext, useState, useCallback } from 'react';
import { evaluate } from 'mathjs';

const CalculatorContext = createContext();

export function CalculatorProvider({ children }) {
  const [mode, setMode] = useState('standard');
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [memory, setMemory] = useState(0);
  const [angleMode, setAngleMode] = useState('deg');
  const [base, setBase] = useState('dec');
  const [soundEnabled, setSoundEnabled] = useState(() => localStorage.getItem('calc-sound') !== 'off');
  const [formatNumbers, setFormatNumbersState] = useState(() => localStorage.getItem('calc-format-num') === 'on');

  const toggleSound = useCallback(() => {
    setSoundEnabled(prev => { const n = !prev; localStorage.setItem('calc-sound', n ? 'on' : 'off'); return n; });
  }, []);

  const toggleFormatNumbers = useCallback(() => {
    setFormatNumbersState(prev => { const n = !prev; localStorage.setItem('calc-format-num', n ? 'on' : 'off'); return n; });
  }, []);

  const append = useCallback((value) => {
    setDisplay(prev => prev === '0' ? String(value) : prev + value);
    setExpression(prev => prev + value);
  }, []);

  const setValue = useCallback((value) => {
    setDisplay(String(value));
    setExpression(String(value));
  }, []);

  const clear = useCallback(() => {
    setDisplay('0');
    setExpression('');
  }, []);

  const backspace = useCallback(() => {
    setDisplay(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
    setExpression(prev => prev.slice(0, -1));
  }, []);

  const calculate = useCallback(() => {
    try {
      let expr = expression
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/π/g, 'pi')
        .replace(/sin\(/g, angleMode === 'deg' ? 'sin(deg2rad(' : 'sin(')
        .replace(/cos\(/g, angleMode === 'deg' ? 'cos(deg2rad(' : 'cos(')
        .replace(/tan\(/g, angleMode === 'deg' ? 'tan(deg2rad(' : 'tan(');

      if (angleMode === 'deg') {
        expr = `deg2rad(x) = x * pi / 180; ${expr}`;
      }

      const result = evaluate(expr);
      const formatted = typeof result === 'number'
        ? (Number.isInteger(result) ? String(result) : parseFloat(result.toFixed(10)).toString())
        : String(result);
      setDisplay(formatted);
      setExpression(formatted);
      return { expression, result: formatted };
    } catch {
      setDisplay('Error');
      return null;
    }
  }, [expression, angleMode]);

  const memoryAdd = useCallback(() => {
    const val = parseFloat(display);
    if (!isNaN(val)) setMemory(prev => prev + val);
  }, [display]);

  const memorySub = useCallback(() => {
    const val = parseFloat(display);
    if (!isNaN(val)) setMemory(prev => prev - val);
  }, [display]);

  const memoryRecall = useCallback(() => {
    setDisplay(String(memory));
    setExpression(String(memory));
  }, [memory]);

  const memoryClear = useCallback(() => setMemory(0), []);

  const applyFunction = useCallback((fn) => {
    try {
      const val = parseFloat(display);
      if (isNaN(val)) return;
      let result;
      switch (fn) {
        case 'sqrt': result = Math.sqrt(val); break;
        case 'cbrt': result = Math.cbrt(val); break;
        case 'square': result = val * val; break;
        case 'cube': result = val * val * val; break;
        case 'reciprocal': result = 1 / val; break;
        case 'factorial': {
          if (val < 0 || !Number.isInteger(val)) { setDisplay('Error'); return; }
          result = 1; for (let i = 2; i <= val; i++) result *= i; break;
        }
        case 'log': result = Math.log10(val); break;
        case 'ln': result = Math.log(val); break;
        case 'sin': result = Math.sin(angleMode === 'deg' ? val * Math.PI / 180 : val); break;
        case 'cos': result = Math.cos(angleMode === 'deg' ? val * Math.PI / 180 : val); break;
        case 'tan': result = Math.tan(angleMode === 'deg' ? val * Math.PI / 180 : val); break;
        case 'asin': result = Math.asin(val) * (angleMode === 'deg' ? 180 / Math.PI : 1); break;
        case 'acos': result = Math.acos(val) * (angleMode === 'deg' ? 180 / Math.PI : 1); break;
        case 'atan': result = Math.atan(val) * (angleMode === 'deg' ? 180 / Math.PI : 1); break;
        case 'abs': result = Math.abs(val); break;
        case 'floor': result = Math.floor(val); break;
        case 'ceil': result = Math.ceil(val); break;
        case 'round': result = Math.round(val); break;
        case 'exp': result = Math.exp(val); break;
        case 'tenpow': result = Math.pow(10, val); break;
        default: return;
      }
      const formatted = Number.isInteger(result) ? String(result) : parseFloat(result.toFixed(10)).toString();
      setDisplay(formatted);
      setExpression(formatted);
    } catch { setDisplay('Error'); }
  }, [display, angleMode]);

  const insertConstant = useCallback((constant) => {
    const values = { pi: Math.PI, e: Math.E };
    if (values[constant] !== undefined) {
      setDisplay(prev => prev === '0' ? String(values[constant]) : prev + values[constant]);
      setExpression(prev => prev + String(values[constant]));
    }
  }, []);

  const changeMode = useCallback((newMode) => {
    setMode(newMode);
    clear();
  }, [clear]);

  return (
    <CalculatorContext.Provider value={{
      mode, display, expression, memory, angleMode, base,
      soundEnabled, formatNumbers,
      setMode: changeMode, setDisplay, setExpression: setValue,
      setAngleMode, setBase,
      append, clear, backspace, calculate, setValue,
      memoryAdd, memorySub, memoryRecall, memoryClear,
      applyFunction, insertConstant,
      toggleSound, toggleFormatNumbers
    }}>
      {children}
    </CalculatorContext.Provider>
  );
}

export const useCalculator = () => useContext(CalculatorContext);
