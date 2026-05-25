import { FiX } from 'react-icons/fi';
import { useHistory } from '../contexts/HistoryContext';

export default function HistoryPanel({ onSelect }) {
  const { history, clearHistory, deleteEntry, exportHistory } = useHistory();

  return (
    <div className="bg-calc-surface rounded-2xl p-4 animate-fade-in">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-calc-text">History</h3>
        <div className="flex gap-2">
          <button onClick={exportHistory} className="text-xs text-calc-primary hover:underline">Export</button>
          {history.length > 0 && (
            <button onClick={clearHistory} className="text-xs text-calc-del hover:underline">Clear</button>
          )}
        </div>
      </div>
      {history.length === 0 ? (
        <p className="text-calc-text-sec text-sm text-center py-8">No calculations yet</p>
      ) : (
        <div className="space-y-1 max-h-60 overflow-y-auto scrollbar-thin">
          {history.map(entry => (
            <div
              key={entry.id}
              onClick={() => onSelect?.(entry)}
              className="flex items-center justify-between p-2 rounded-lg hover:bg-calc-bg cursor-pointer group transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="text-calc-text-sec text-xs truncate">{entry.expression}</div>
                <div className="font-semibold text-calc-text text-sm">{entry.result}</div>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); deleteEntry(entry.id); }}
                className="opacity-0 group-hover:opacity-100 text-calc-del p-1 transition-opacity"
              >
                <FiX size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
