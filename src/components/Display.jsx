import { useEffect, useRef, useState } from 'react';
import { FiShare, FiCheck } from 'react-icons/fi';
import { useShare } from '../hooks/useShare';
import { useCalculator } from '../contexts/CalculatorContext';
import { formatNumber } from '../calculators/utils/mathHelpers';

export default function Display({ value, expression, history = [] }) {
  const displayRef = useRef(null);
  const { share } = useShare();
  const { formatNumbers: fmtOn } = useCalculator();
  const [copied, setCopied] = useState(false);

  const displayValue = fmtOn && !isNaN(parseFloat(value)) ? formatNumber(parseFloat(value)) : value;

  useEffect(() => {
    if (displayRef.current) displayRef.current.scrollLeft = displayRef.current.scrollWidth;
  }, [displayValue]);

  const handleShare = async () => {
    const text = expression && expression !== value ? `${expression} = ${value}` : value;
    const result = await share(text);
    if (result === 'copied') { setCopied(true); setTimeout(() => setCopied(false), 2000); }
  };

  return (
    <div className="w-full bg-calc-surface rounded-2xl p-4 mb-3 shadow-inner min-h-[100px] flex flex-col justify-end relative">
      {expression && expression !== value && (
        <div className="text-calc-text-sec text-sm text-right mb-1 truncate overflow-x-auto scrollbar-thin">{expression}</div>
      )}
      {history.length > 0 && (
        <div className="text-calc-text-sec/60 text-xs text-right mb-1 space-y-0.5">
          {history.slice(-3).reverse().map((h, i) => (
            <div key={i} className="truncate">{h.expression} = {h.result}</div>
          ))}
        </div>
      )}
      <div ref={displayRef}
        className="text-right text-3xl md:text-4xl font-bold text-calc-text tracking-tight overflow-x-auto scrollbar-thin whitespace-nowrap transition-all duration-150">
        {displayValue}
      </div>
      <button onClick={handleShare}
        className="absolute top-2 right-2 text-calc-text-sec hover:text-calc-text p-1.5 rounded-lg hover:bg-calc-bg transition-colors"
        title="Share result">
        {copied ? <FiCheck className="text-sm" /> : <FiShare className="text-sm" />}
      </button>
    </div>
  );
}
