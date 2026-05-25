import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { FiHome, FiGrid, FiRepeat, FiTool, FiClock, FiSun, FiMoon, FiHelpCircle, FiMoreHorizontal } from 'react-icons/fi';
import { useTheme } from '../contexts/ThemeContext';

const links = [
  { to: '/', label: 'home', icon: FiHome },
  { to: '/calculator', label: 'calc', icon: FiGrid },
  { to: '/converter', label: 'convert', icon: FiRepeat },
  { to: '/tools', label: 'tools', icon: FiTool },
  { to: '/history', label: 'history', icon: FiClock },
];

export default function Navbar({ onSettings, onShortcuts }) {
  const { t } = useTranslation();
  const { dark, toggleTheme } = useTheme();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-calc-surface border-t border-gray-700/50
                    md:top-0 md:bottom-auto md:border-t-0 md:border-b safe-area-bottom">
      <div className="flex items-center justify-around h-14 md:h-12 max-w-lg mx-auto px-2">
        {links.map(l => {
          const Icon = l.icon;
          return (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center px-2 py-1 rounded-lg transition-colors duration-150 text-xs
                 ${isActive ? 'text-calc-accent' : 'text-calc-text-sec hover:text-calc-text'}`
              }>
              <Icon className="text-lg mb-0.5" />
              <span className="text-[10px] leading-tight">{t(`nav.${l.label}`)}</span>
            </NavLink>
          );
        })}
        <button onClick={toggleTheme}
          className="flex flex-col items-center justify-center px-2 py-1 rounded-lg text-calc-text-sec hover:text-calc-text transition-colors duration-150 text-xs">
          {dark ? <FiSun className="text-lg mb-0.5" /> : <FiMoon className="text-lg mb-0.5" />}
          <span className="text-[10px] leading-tight">{t('nav.theme')}</span>
        </button>
        <button onClick={onShortcuts}
          className="flex flex-col items-center justify-center px-2 py-1 rounded-lg text-calc-text-sec hover:text-calc-text transition-colors duration-150 text-xs">
          <FiHelpCircle className="text-lg mb-0.5" />
          <span className="text-[10px] leading-tight">?</span>
        </button>
        <button onClick={onSettings}
          className="flex flex-col items-center justify-center px-2 py-1 rounded-lg text-calc-text-sec hover:text-calc-text transition-colors duration-150 text-xs">
          <FiMoreHorizontal className="text-lg mb-0.5" />
          <span className="text-[10px] leading-tight">More</span>
        </button>
      </div>
    </nav>
  );
}
