import { useSound } from '../hooks/useSound';
import { useCalculator } from '../contexts/CalculatorContext';

export default function Button({
  label, onClick, variant = 'num', wide = false, disabled = false, active = false, title
}) {
  const { click } = useSound();
  const { soundEnabled } = useCalculator();

  const handleClick = (e) => {
    if (soundEnabled) click();
    onClick?.(e);
  };

  const base = 'btn-calc text-sm md:text-base font-bold';
  const variants = {
    num: 'bg-calc-surface text-calc-num border border-gray-700/20 dark:border-gray-600/30 hover:bg-calc-num/10',
    op: 'bg-calc-op/15 text-calc-op hover:bg-calc-op/25',
    func: 'bg-calc-func/15 text-calc-func hover:bg-calc-func/25 text-xs',
    eq: 'bg-calc-eq text-white hover:brightness-110 shadow-lg shadow-calc-eq/25',
    del: 'bg-calc-del/15 text-calc-del hover:bg-calc-del/25',
    memory: 'bg-calc-memory/15 text-calc-memory hover:bg-calc-memory/25 text-xs',
    accent: 'bg-calc-accent/15 text-calc-accent hover:bg-calc-accent/25',
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      title={title}
      className={`${base} ${variants[variant] || variants.num} ${wide ? 'col-span-2' : ''}
                 ${active ? 'ring-2 ring-calc-accent scale-95' : ''}
                 disabled:opacity-30 disabled:cursor-not-allowed h-12 md:h-14`}
    >
      {label}
    </button>
  );
}
