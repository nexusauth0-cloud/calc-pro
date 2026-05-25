import { useState } from 'react';
import { FiX } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import { useHistory } from '../contexts/HistoryContext';

export default function HistoryPage() {
  const { t } = useTranslation();
  const { history, clearHistory, deleteEntry, exportHistory } = useHistory();
  const [search, setSearch] = useState('');

  const filtered = search
    ? history.filter(h =>
        (h.expression || '').toLowerCase().includes(search.toLowerCase()) ||
        (h.result || '').toLowerCase().includes(search.toLowerCase()))
    : history;

  return (
    <div className="max-w-lg mx-auto px-1 pb-20 md:pt-4 md:pb-4">
      <h2 className="text-lg font-bold text-calc-text mb-3">{t('history.title')}</h2>

      <div className="bg-calc-surface rounded-2xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-calc-text-sec">{filtered.length} / {history.length} {t('history.entries')}</span>
          <div className="flex gap-2">
            <button onClick={exportHistory}
              className="px-3 py-1.5 text-xs font-medium bg-calc-bg text-calc-primary rounded-lg hover:bg-calc-primary/10 transition-colors">{t('history.export')}</button>
            {history.length > 0 && (
              <button onClick={clearHistory}
                className="px-3 py-1.5 text-xs font-medium bg-calc-bg text-calc-del rounded-lg hover:bg-calc-del/10 transition-colors">{t('history.clearAll')}</button>
            )}
          </div>
        </div>

        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search history..." 
          className="w-full bg-calc-bg text-calc-text px-3 py-2 rounded-xl text-sm outline-none mb-3" />

        {filtered.length === 0 ? (
          <div className="text-center py-12 text-calc-text-sec">
            <div className="text-3xl mb-2 flex justify-center"><FiClock /></div>
            <p className="text-sm">{search ? 'No matching entries' : t('history.noHistory')}</p>
            <p className="text-xs mt-1">{search ? 'Try a different search term' : t('history.noHistoryDesc')}</p>
          </div>
        ) : (
          <div className="space-y-1 max-h-[55vh] overflow-y-auto scrollbar-thin">
            {filtered.map(entry => (
              <div key={entry.id}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-calc-bg group transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="text-calc-text-sec text-xs truncate">{entry.expression}</div>
                  <div className="font-bold text-calc-text">{entry.result}</div>
                  <div className="text-[10px] text-calc-text-sec/60">
                    {new Date(entry.timestamp).toLocaleString()}
                  </div>
                </div>
                <button onClick={() => deleteEntry(entry.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 text-calc-del hover:bg-calc-del/10 rounded-lg transition-all"><FiX size={14} /></button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
