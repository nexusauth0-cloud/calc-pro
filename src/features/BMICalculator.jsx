import { useState } from 'react';
import { useTranslation } from 'react-i18next';

function getBMICategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', color: '#3b82f6' };
  if (bmi < 25) return { label: 'Normal', color: '#10b981' };
  if (bmi < 30) return { label: 'Overweight', color: '#f59e0b' };
  if (bmi < 35) return { label: 'Obese Class I', color: '#f97316' };
  if (bmi < 40) return { label: 'Obese Class II', color: '#ef4444' };
  return { label: 'Obese Class III', color: '#dc2626' };
}

export default function BMICalculator() {
  const { t } = useTranslation();
  const [weight, setWeight] = useState('70');
  const [height, setHeight] = useState('175');
  const [unit, setUnit] = useState('metric');

  const weightKg = unit === 'metric' ? parseFloat(weight) : parseFloat(weight) * 0.453592;
  const heightM = unit === 'metric' ? parseFloat(height) / 100 : parseFloat(height) * 0.0254;

  const bmi = weightKg && heightM ? weightKg / (heightM * heightM) : 0;
  const category = getBMICategory(bmi);

  return (
    <div className="animate-fade-in p-1">
      <div className="bg-calc-surface rounded-2xl p-4 shadow-sm">
        <h2 className="font-bold text-calc-text mb-3">{t('tools.bmiTitle')}</h2>

        <div className="flex gap-2 mb-4">
          <button onClick={() => setUnit('metric')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${unit === 'metric' ? 'bg-calc-primary text-white' : 'bg-calc-bg text-calc-text-sec'}`}>
            {t('tools.metric')}
          </button>
          <button onClick={() => setUnit('imperial')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${unit === 'imperial' ? 'bg-calc-primary text-white' : 'bg-calc-bg text-calc-text-sec'}`}>
            {t('tools.imperial')}
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-xs text-calc-text-sec">{unit === 'metric' ? t('tools.weight') : t('tools.weightImp')}</label>
            <input type="number" value={weight} onChange={e => setWeight(e.target.value)}
              className="w-full bg-calc-bg text-calc-text px-3 py-2 rounded-xl text-sm outline-none" />
          </div>
          <div>
            <label className="text-xs text-calc-text-sec">{unit === 'metric' ? t('tools.height') : t('tools.heightImp')}</label>
            <input type="number" value={height} onChange={e => setHeight(e.target.value)}
              className="w-full bg-calc-bg text-calc-text px-3 py-2 rounded-xl text-sm outline-none" />
          </div>
        </div>

        {bmi > 0 && (
          <div className="mt-4 text-center animate-bounce-in">
            <div className="text-4xl font-bold" style={{ color: category.color }}>{bmi.toFixed(1)}</div>
            <div className="text-sm font-medium mt-1" style={{ color: category.color }}>{category.label}</div>
            <div className="text-xs text-calc-text-sec mt-1">{t('tools.healthyRange')}: 18.5-24.9</div>

            <div className="mt-3 h-2 bg-calc-bg rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min((bmi / 45) * 100, 100)}%`, backgroundColor: category.color }} />
            </div>
            <div className="flex justify-between text-[10px] text-calc-text-sec mt-1">
              <span>0</span><span>18.5</span><span>25</span><span>30</span><span>35</span><span>40+</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
