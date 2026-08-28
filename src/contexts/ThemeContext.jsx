import { createContext, useContext, useState, useEffect } from 'react';

const THEME_KEY = 'calc-theme-config';

const THEMES = [
  { id: 'dark', label: 'Dark', dark: true, accent: '#f59e0b' },
  { id: 'light', label: 'Light', dark: false, accent: '#3b82f6' },
  { id: 'purple', label: 'Purple', dark: true, accent: '#a855f7', colors: { primary: '#a855f7', secondary: '#d946ef', surface: '#1e1b4b', bg: '#0f0720' } },
  { id: 'forest', label: 'Forest', dark: true, accent: '#22c55e', colors: { primary: '#22c55e', secondary: '#16a34a', surface: '#052e16', bg: '#021a0b' } },
  { id: 'ocean', label: 'Ocean', dark: true, accent: '#06b6d4', colors: { primary: '#06b6d4', secondary: '#0891b2', surface: '#0c4a6e', bg: '#082f49' } },
  { id: 'sunset', label: 'Sunset', dark: false, accent: '#f97316', colors: { primary: '#f97316', secondary: '#ef4444', surface: '#fff7ed', bg: '#ffedd5' } },
];

const ThemeContext = createContext();

function applyCustomTheme(theme) {
  const root = document.documentElement;
  if (theme.colors) {
    root.classList.remove('dark', 'light');
    root.style.setProperty('--calc-bg', theme.colors.bg);
    root.style.setProperty('--calc-surface', theme.colors.surface);
    root.style.setProperty('--calc-primary', theme.colors.primary);
    root.style.setProperty('--calc-secondary', theme.colors.secondary);
    root.style.setProperty('--calc-accent', theme.accent);
    root.style.setProperty('--calc-text', theme.dark ? '#f1f5f9' : '#0f172a');
    root.style.setProperty('--calc-text-sec', theme.dark ? '#94a3b8' : '#64748b');
    root.style.setProperty('--calc-op', theme.accent);
    root.style.setProperty('--calc-num', theme.colors.primary);
    root.style.setProperty('--calc-func', theme.colors.secondary);
  } else {
    root.classList.toggle('dark', theme.dark);
    root.style.removeProperty('--calc-bg');
    root.style.removeProperty('--calc-surface');
    root.style.removeProperty('--calc-primary');
    root.style.removeProperty('--calc-secondary');
    root.style.removeProperty('--calc-accent');
    root.style.removeProperty('--calc-text');
    root.style.removeProperty('--calc-text-sec');
    root.style.removeProperty('--calc-op');
    root.style.removeProperty('--calc-num');
    root.style.removeProperty('--calc-func');
  }
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      const found = THEMES.find(t => t.id === saved);
      if (found) return found;
    } catch {
      // ignore malformed stored theme; fall through to system preference
    }
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? THEMES[0] : THEMES[1];
  });

  useEffect(() => {
    applyCustomTheme(theme);
    localStorage.setItem(THEME_KEY, theme.id);
  }, [theme]);

  const setTheme = (id) => {
    const t = THEMES.find(t => t.id === id);
    if (t) setThemeState(t);
  };

  const toggleTheme = () => {
    setThemeState(prev => prev.dark ? THEMES[1] : THEMES[0]);
  };

  return (
    <ThemeContext.Provider value={{ theme, themes: THEMES, setTheme, toggleTheme, dark: theme.dark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
