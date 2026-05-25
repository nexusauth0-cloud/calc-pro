import { useState } from 'react';
import { FiCalendar } from 'react-icons/fi';

export default function DateCalculator() {
  const today = new Date().toISOString().split('T')[0];
  const [date1, setDate1] = useState(today);
  const [date2, setDate2] = useState(today);
  const [mode, setMode] = useState('diff');
  const [baseDate, setBaseDate] = useState(today);
  const [addDays, setAddDays] = useState('');
  const [addResult, setAddResult] = useState('');

  const calcDiff = () => {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diffMs = Math.abs(d2 - d1);
    const days = Math.floor(diffMs / 86400000);
    const hours = Math.floor((diffMs % 86400000) / 3600000);
    const minutes = Math.floor((diffMs % 3600000) / 60000);
    return { days, hours, minutes, totalHours: (diffMs / 3600000).toFixed(1) };
  };

  const handleAddDays = () => {
    const d = new Date(baseDate);
    d.setDate(d.getDate() + (parseInt(addDays) || 0));
    setAddResult(d.toDateString());
  };

  const diff = calcDiff();

  return (
    <div className="bg-calc-surface rounded-2xl p-4 space-y-4">
      <div className="flex items-center gap-2 text-calc-text font-bold"><FiCalendar /> Date Calculator</div>

      <div className="flex gap-2">
        <button onClick={() => setMode('diff')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${mode === 'diff' ? 'bg-calc-accent text-white' : 'bg-calc-bg text-calc-text-sec'}`}>Date Difference</button>
        <button onClick={() => setMode('add')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${mode === 'add' ? 'bg-calc-accent text-white' : 'bg-calc-bg text-calc-text-sec'}`}>Add/Subtract Days</button>
      </div>

      {mode === 'diff' ? (
        <div className="space-y-3">
          <div>
            <label className="text-xs text-calc-text-sec mb-1 block">Start Date</label>
            <input type="date" value={date1} onChange={e => setDate1(e.target.value)}
              className="w-full bg-calc-bg text-calc-text px-3 py-2 rounded-xl text-sm outline-none" />
          </div>
          <div>
            <label className="text-xs text-calc-text-sec mb-1 block">End Date</label>
            <input type="date" value={date2} onChange={e => setDate2(e.target.value)}
              className="w-full bg-calc-bg text-calc-text px-3 py-2 rounded-xl text-sm outline-none" />
          </div>
          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-calc-bg">
            <div><div className="text-[10px] text-calc-text-sec">Days</div><div className="text-xl font-bold text-calc-accent">{diff.days}</div></div>
            <div><div className="text-[10px] text-calc-text-sec">Hours</div><div className="text-lg font-bold text-calc-text">{diff.totalHours}</div></div>
            <div><div className="text-[10px] text-calc-text-sec">Weeks</div><div className="text-lg font-bold text-calc-primary">{(diff.days / 7).toFixed(1)}</div></div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div>
            <label className="text-xs text-calc-text-sec mb-1 block">Date</label>
            <input type="date" value={baseDate} onChange={e => setBaseDate(e.target.value)}
              className="w-full bg-calc-bg text-calc-text px-3 py-2 rounded-xl text-sm outline-none" />
          </div>
          <div>
            <label className="text-xs text-calc-text-sec mb-1 block">Days to Add (negative to subtract)</label>
            <input type="number" value={addDays} onChange={e => { setAddDays(e.target.value); setTimeout(handleAddDays, 0); }}
              className="w-full bg-calc-bg text-calc-text px-3 py-2 rounded-xl text-sm outline-none" placeholder="0" />
          </div>
          <button onClick={handleAddDays}
            className="w-full py-2 bg-calc-accent text-white rounded-xl text-xs font-bold hover:brightness-110">Calculate</button>
          {addResult && (
            <div className="p-3 bg-calc-bg rounded-xl text-center">
              <div className="text-xs text-calc-text-sec">Result</div>
              <div className="text-lg font-bold text-calc-accent">{addResult}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
