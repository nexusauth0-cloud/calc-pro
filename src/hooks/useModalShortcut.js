import { useEffect } from 'react';

export function useModalShortcut(onShortcut) {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === '?' && !e.repeat) {
        onShortcut();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onShortcut]);
}
