import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import BMICalculator from '../features/BMICalculator';
import ConstantsReference from '../features/ConstantsReference';
import EquationSolver from '../features/EquationSolver';
import PercentCalculator from '../features/PercentCalculator';
import TipCalculator from '../features/TipCalculator';
import DateCalculator from '../features/DateCalculator';
import FuelConverter from '../features/FuelConverter';
import ClothingSizeConverter from '../features/ClothingSizeConverter';
import ColorConverter from '../features/ColorConverter';
import RandomGenerator from '../features/RandomGenerator';
import StopwatchTimer from '../features/StopwatchTimer';
import LoanCalculator from '../features/LoanCalculator';

const tabs = ['bmi', 'percent', 'tip', 'date', 'fuel', 'clothing', 'color', 'random', 'stopwatch', 'loan', 'constants', 'solver'];

export default function ToolsPage() {
  const { t } = useTranslation();
  const [tab, setTab] = useState(tabs[0]);

  return (
    <div className="max-w-lg mx-auto px-1 pb-20 md:pt-4 md:pb-4">
      <h2 className="text-lg font-bold text-calc-text mb-3 hidden md:block">{t('tools.title')}</h2>

      <div className="flex gap-1.5 mb-3 p-1 bg-calc-bg rounded-xl overflow-x-auto scrollbar-thin">
        {tabs.map(id => (
          <button key={id} onClick={() => setTab(id)}
            className={`flex-shrink-0 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
              tab === id ? 'bg-calc-surface text-calc-accent shadow-sm' : 'text-calc-text-sec hover:text-calc-text'
            }`}>
            {id === 'percent' ? '%' : t(`tools.${id}`, id)}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {tab === 'bmi' && <BMICalculator />}
        {tab === 'percent' && <PercentCalculator />}
        {tab === 'tip' && <TipCalculator />}
        {tab === 'date' && <DateCalculator />}
        {tab === 'fuel' && <FuelConverter />}
        {tab === 'clothing' && <ClothingSizeConverter />}
        {tab === 'color' && <ColorConverter />}
        {tab === 'random' && <RandomGenerator />}
        {tab === 'stopwatch' && <StopwatchTimer />}
        {tab === 'loan' && <LoanCalculator />}
        {tab === 'constants' && <ConstantsReference />}
        {tab === 'solver' && <EquationSolver />}
      </div>
    </div>
  );
}
