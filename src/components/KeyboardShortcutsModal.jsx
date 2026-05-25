import { useEffect, useCallback } from 'react';
import { FiX } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';

const allShortcuts = [
  { keys: ['0-9'], tKey: 'digits' },
  { keys: ['.'], tKey: 'decimal' },
  { keys: ['+', '-', '*', '/', '%'], tKey: 'operators' },
  { keys: ['Enter'], tKey: 'calculate' },
  { keys: ['Escape'], tKey: 'clear' },
  { keys: ['Backspace'], tKey: 'backspace' },
  { keys: ['(', ')'], tKey: 'parens' },
  { keys: ['?'], tKey: 'close_modal' },
];

export default function KeyboardShortcutsModal({ isOpen, onClose }) {
  const { t } = useTranslation();

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape' || e.key === '?') onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fade-in" onClick={onClose}>
      <div className="bg-calc-surface rounded-2xl p-5 max-w-sm w-full shadow-2xl animate-bounce-in" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-calc-text text-lg">{t('shortcuts.title')}</h2>
          <button onClick={onClose} className="text-calc-text-sec hover:text-calc-text p-1"><FiX size={20} /></button>
        </div>
        <div className="space-y-2">
          {allShortcuts.map((s, i) => (
            <div key={i} className="flex items-center justify-between py-1.5">
              <span className="text-sm text-calc-text">{t(`shortcuts.${s.tKey}`)}</span>
              <div className="flex gap-1">
                {s.keys.map((k, j) => (
                  <kbd key={j} className="px-2 py-0.5 bg-calc-bg rounded text-xs font-mono font-bold text-calc-accent border border-gray-600/30">
                    {k}
                  </kbd>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
