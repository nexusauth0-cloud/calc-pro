import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { LANGUAGES } from '../i18n/i18n';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const current = LANGUAGES.find(l => l.code === i18n.language) || LANGUAGES[0];

  const switchLang = (code) => {
    i18n.changeLanguage(code);
    localStorage.setItem('calc-lang', code);
    setOpen(false);
  };

  useEffect(() => {
    const handleClick = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="text-calc-text-sec hover:text-calc-text text-xs font-medium px-2 py-1 rounded-lg hover:bg-calc-bg transition-colors"
      >
        {current.native}
      </button>
      {open && (
        <div className="absolute bottom-full md:top-full md:bottom-auto mb-1 md:mt-1 right-0 bg-calc-surface border border-gray-700/30 rounded-xl shadow-xl overflow-hidden z-50 animate-fade-in min-w-[140px]">
          {LANGUAGES.map(l => (
            <button
              key={l.code}
              onClick={() => switchLang(l.code)}
              className={`w-full text-left px-3 py-2 text-sm transition-colors hover:bg-calc-bg ${
                l.code === i18n.language ? 'text-calc-accent font-bold' : 'text-calc-text'
              }`}
            >
              <span className="mr-2">{l.label}</span>
              <span className="text-calc-text-sec text-xs">{l.native}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
