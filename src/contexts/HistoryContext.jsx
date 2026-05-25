import { createContext, useContext, useState, useCallback } from 'react';

const HistoryContext = createContext();

export function HistoryProvider({ children }) {
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('calc-history');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const addEntry = useCallback((entry) => {
    const newEntry = { ...entry, id: Date.now(), timestamp: new Date().toISOString() };
    setHistory(prev => {
      const updated = [newEntry, ...prev].slice(0, 100);
      localStorage.setItem('calc-history', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    localStorage.removeItem('calc-history');
  }, []);

  const deleteEntry = useCallback((id) => {
    setHistory(prev => {
      const updated = prev.filter(e => e.id !== id);
      localStorage.setItem('calc-history', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const exportHistory = useCallback(() => {
    const blob = new Blob([JSON.stringify(history, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `calc-history-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [history]);

  const importHistory = useCallback((data) => {
    if (Array.isArray(data)) {
      setHistory(data);
      localStorage.setItem('calc-history', JSON.stringify(data));
    }
  }, []);

  return (
    <HistoryContext.Provider value={{ history, addEntry, clearHistory, deleteEntry, exportHistory, importHistory }}>
      {children}
    </HistoryContext.Provider>
  );
}

export const useHistory = () => useContext(HistoryContext);
