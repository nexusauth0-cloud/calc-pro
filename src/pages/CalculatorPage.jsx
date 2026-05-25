import { useTranslation } from 'react-i18next';
import { useCalculator } from '../contexts/CalculatorContext';
import StandardCalculator from '../calculators/StandardCalculator';
import ScientificCalculator from '../calculators/ScientificCalculator';
import ProgrammerCalculator from '../calculators/ProgrammerCalculator';
import GraphingCalculator from '../calculators/GraphingCalculator';

export default function CalculatorPage() {
  const { t } = useTranslation();
  const { mode } = useCalculator();

  return (
    <div className="max-w-lg mx-auto px-1 pb-20 md:pt-4 md:pb-4">
      <h2 className="text-lg font-bold text-calc-text mb-3 capitalize hidden md:block">
        {t(`calc.${mode}`)} {t('nav.calc')}
      </h2>

      {mode === 'standard' && <StandardCalculator />}
      {mode === 'scientific' && <ScientificCalculator />}
      {mode === 'programmer' && <ProgrammerCalculator />}
      {mode === 'graphing' && <GraphingCalculator />}
    </div>
  );
}
