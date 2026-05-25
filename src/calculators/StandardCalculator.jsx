import { useCallback, useRef } from 'react';
import { useCalculator } from '../contexts/CalculatorContext';
import { useHistory } from '../contexts/HistoryContext';
import Display from '../components/Display';
import Button from '../components/Button';
import ModeSwitcher from '../components/ModeSwitcher';

export default function StandardCalculator() {
  const { display, expression, append, clear, backspace, calculate, memoryAdd, memorySub, memoryRecall, memoryClear } = useCalculator();
  const { addEntry } = useHistory();

  const handleCalculate = useCallback(() => {
    const result = calculate();
    if (result) addEntry(result);
  }, [calculate, addEntry]);

  const handleOperator = useCallback((op) => {
    append(` ${op} `);
  }, [append]);

  const longPressRef = useRef(null);

  const startLongPress = useCallback((fn) => {
    fn();
    longPressRef.current = setInterval(fn, 100);
  }, []);

  const stopLongPress = useCallback(() => {
    if (longPressRef.current) { clearInterval(longPressRef.current); longPressRef.current = null; }
  }, []);

  return (
    <div className="animate-fade-in">
      <ModeSwitcher />
      <Display value={display} expression={expression} />

      <div className="grid grid-cols-4 gap-1.5 md:gap-2 mb-2">
        <Button variant="memory" label="MC" onClick={memoryClear} title="Memory Clear" />
        <Button variant="memory" label="MR" onClick={memoryRecall} title="Memory Recall" />
        <Button variant="memory" label="M+" onClick={memoryAdd} title="Memory Add" />
        <Button variant="memory" label="M-" onClick={memorySub} title="Memory Subtract" />
      </div>

      <div className="grid grid-cols-4 gap-1.5 md:gap-2">
        <Button variant="del" label="AC" onClick={clear} />
        <div className="contents" onMouseDown={() => startLongPress(backspace)} onMouseUp={stopLongPress} onMouseLeave={stopLongPress}
          onTouchStart={() => startLongPress(backspace)} onTouchEnd={stopLongPress} onTouchCancel={stopLongPress}>
          <Button variant="del" label="⌫" onClick={backspace} />
        </div>
        <Button variant="func" label="%" onClick={() => handleOperator('%')} />
        <Button variant="op" label="÷" onClick={() => handleOperator('÷')} />

        <Button label="7" onClick={() => append('7')} />
        <Button label="8" onClick={() => append('8')} />
        <Button label="9" onClick={() => append('9')} />
        <Button variant="op" label="×" onClick={() => handleOperator('×')} />

        <Button label="4" onClick={() => append('4')} />
        <Button label="5" onClick={() => append('5')} />
        <Button label="6" onClick={() => append('6')} />
        <Button variant="op" label="-" onClick={() => handleOperator('-')} />

        <Button label="1" onClick={() => append('1')} />
        <Button label="2" onClick={() => append('2')} />
        <Button label="3" onClick={() => append('3')} />
        <Button variant="op" label="+" onClick={() => handleOperator('+')} />

        <Button wide label="0" onClick={() => append('0')} />
        <Button label="." onClick={() => append('.')} />
        <Button variant="eq" label="=" onClick={handleCalculate} />
      </div>
    </div>
  );
}
