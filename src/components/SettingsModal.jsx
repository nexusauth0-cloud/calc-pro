import { FiX } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';
import { useCalculator } from '../contexts/CalculatorContext';
import { LANGUAGES } from '../i18n/i18n';

export default function SettingsModal({ isOpen, onClose }) {
  const { t, i18n } = useTranslation();
  const { theme, themes, setTheme } = useTheme();
  const { soundEnabled, formatNumbers, toggleSound, toggleFormatNumbers } = useCalculator();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50 animate-fade-in" onClick={onClose}>
      <div className="bg-calc-surface rounded-t-2xl md:rounded-2xl p-5 w-full max-w-sm max-h-[85vh] overflow-y-auto animate-slide-up shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-calc-text text-lg">Settings</h2>
          <button onClick={onClose} className="text-calc-text-sec hover:text-calc-text p-1"><FiX size={20} /></button>
        </div>

        <div className="space-y-5">
          <section>
            <h3 className="text-xs font-medium text-calc-text-sec uppercase tracking-wide mb-2">Theme</h3>
            <div className="flex flex-wrap gap-1.5">
              {themes.map(t => (
                <button key={t.id} onClick={() => setTheme(t.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    theme.id === t.id ? 'text-white shadow-sm' : 'bg-calc-bg text-calc-text-sec hover:text-calc-text'
                  }`}
                  style={theme.id === t.id ? { backgroundColor: t.accent } : {}}>
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: t.accent }} />
                  {t.label}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-medium text-calc-text-sec uppercase tracking-wide mb-2">Language</h3>
            <div className="flex flex-wrap gap-1.5">
              {LANGUAGES.map(l => (
                <button key={l.code} onClick={() => { i18n.changeLanguage(l.code); localStorage.setItem('calc-lang', l.code); }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    i18n.language === l.code ? 'bg-calc-accent text-white' : 'bg-calc-bg text-calc-text-sec hover:text-calc-text'
                  }`}>
                  {l.native}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-medium text-calc-text-sec uppercase tracking-wide mb-2">Preferences</h3>
            <div className="space-y-1">
              <ToggleRow label="Sound effects" enabled={soundEnabled} onToggle={toggleSound} />
              <ToggleRow label="Number formatting (commas)" enabled={formatNumbers} onToggle={toggleFormatNumbers} />
            </div>
          </section>
        </div>

        {navigator.share && (
          <button onClick={() => { navigator.share({ title: 'CalcPro', text: 'Check out CalcPro - the ultimate calculator & unit converter PWA!' }); }}
            className="w-full mt-4 py-2.5 bg-calc-bg rounded-xl text-xs font-medium text-calc-text hover:bg-calc-accent/10 transition-colors">
            Share CalcPro
          </button>
        )}
      </div>
    </div>
  );
}

function ToggleRow({ label, enabled, onToggle }) {
  return (
    <button onClick={onToggle}
      className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-calc-bg transition-colors">
      <span className="text-sm text-calc-text">{label}</span>
      <span className={`px-2 py-0.5 rounded text-xs font-bold transition-colors ${
        enabled ? 'bg-calc-eq/20 text-calc-eq' : 'bg-calc-del/20 text-calc-del'
      }`}>{enabled ? 'ON' : 'OFF'}</span>
    </button>
  );
}
