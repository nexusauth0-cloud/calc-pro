import { useTranslation } from 'react-i18next';
import { useCalculator } from '../contexts/CalculatorContext';

const modes = ['standard', 'scientific', 'programmer', 'graphing'];

export default function ModeSwitcher() {
  const { t } = useTranslation();
  const { mode, setMode } = useCalculator();

  return (
    <div className="flex gap-1 mb-3 p-1 bg-calc-bg rounded-xl">
      {modes.map(m => (
        <button
          key={m}
          onClick={() => setMode(m)}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all duration-200
                     ${mode === m
                       ? 'bg-calc-surface text-calc-accent shadow-sm'
                       : 'text-calc-text-sec hover:text-calc-text'}`}
        >
          {t(`calc.${m}`)}
        </button>
      ))}
    </div>
  );
}
