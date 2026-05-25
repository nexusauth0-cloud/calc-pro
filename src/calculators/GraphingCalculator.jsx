import { useState, useRef, useEffect, useCallback } from 'react';
import { FiDownload, FiX } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import { evalMathExpr } from './utils/mathHelpers';
import ModeSwitcher from '../components/ModeSwitcher';

export default function GraphingCalculator() {
  const { t } = useTranslation();
  const [expr, setExpr] = useState('sin(x)');
  const [color, setColor] = useState('#3b82f6');
  const [functions, setFunctions] = useState([{ expr: 'sin(x)', color: '#3b82f6' }]);
  const [range, setRange] = useState({ xMin: -10, xMax: 10, yMin: -5, yMax: 5 });
  const canvasRef = useRef(null);
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const rangeStart = useRef({ xMin: -10, xMax: 10, yMin: -5, yMax: 5 });

  const addFunction = useCallback(() => {
    if (expr.trim()) {
      setFunctions(prev => [...prev, { expr: expr.trim(), color }]);
      setExpr('');
    }
  }, [expr, color]);

  const removeFunction = useCallback((index) => {
    setFunctions(prev => prev.filter((_, i) => i !== index));
  }, []);

  const exportPng = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'graph.png';
    link.href = canvas.toDataURL();
    link.click();
  }, []);

  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const factor = e.deltaY > 0 ? 1.1 : 0.9;
    const rect = canvasRef.current.getBoundingClientRect();
    const mx = (e.clientX - rect.left) / rect.width;
    const my = 1 - (e.clientY - rect.top) / rect.height;
    const cx = range.xMin + mx * (range.xMax - range.xMin);
    const cy = range.yMin + my * (range.yMax - range.yMin);
    setRange(prev => ({
      xMin: cx + (prev.xMin - cx) * factor,
      xMax: cx + (prev.xMax - cx) * factor,
      yMin: cy + (prev.yMin - cy) * factor,
      yMax: cy + (prev.yMax - cy) * factor,
    }));
  }, [range]);

  const handleMouseDown = useCallback((e) => {
    isDragging.current = true;
    dragStart.current = { x: e.clientX, y: e.clientY };
    rangeStart.current = { ...range };
  }, [range]);

  const handleMouseMove = useCallback((e) => {
    if (!isDragging.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const dx = (e.clientX - dragStart.current.x) / rect.width * (range.xMax - range.xMin);
    const dy = (e.clientY - dragStart.current.y) / rect.height * (range.yMax - range.yMin);
    setRange({
      xMin: rangeStart.current.xMin - dx,
      xMax: rangeStart.current.xMax - dx,
      yMin: rangeStart.current.yMin + dy,
      yMax: rangeStart.current.yMax + dy,
    });
  }, [range]);

  const handleTouchStart = useCallback((e) => {
    const t = e.touches[0];
    isDragging.current = true;
    dragStart.current = { x: t.clientX, y: t.clientY };
    rangeStart.current = { ...range };
  }, [range]);

  const handleTouchMove = useCallback((e) => {
    if (!isDragging.current || e.touches.length !== 1) return;
    e.preventDefault();
    const t = e.touches[0];
    const rect = canvasRef.current.getBoundingClientRect();
    const dx = (t.clientX - dragStart.current.x) / rect.width * (range.xMax - range.xMin);
    const dy = (t.clientY - dragStart.current.y) / rect.height * (range.yMax - range.yMin);
    setRange({
      xMin: rangeStart.current.xMin - dx,
      xMax: rangeStart.current.xMax - dx,
      yMin: rangeStart.current.yMin + dy,
      yMax: rangeStart.current.yMax + dy,
    });
  }, [range]);

  const handleTouchEnd = useCallback(() => { isDragging.current = false; }, []);

  const handleMouseUp = useCallback(() => { isDragging.current = false; }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width = canvas.clientWidth;
    const H = canvas.height = canvas.clientHeight;

    ctx.clearRect(0, 0, W, H);

    const { xMin, xMax, yMin, yMax } = range;
    const xScale = W / (xMax - xMin);
    const yScale = H / (yMax - yMin);
    const toX = (x) => (x - xMin) * xScale;
    const toY = (y) => H - (y - yMin) * yScale;

    ctx.strokeStyle = '#475569'; ctx.lineWidth = 0.5;
    const xStep = Math.pow(10, Math.floor(Math.log10(xMax - xMin)) - 1);
    const yStep = Math.pow(10, Math.floor(Math.log10(yMax - yMin)) - 1);
    for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax; x += xStep) {
      ctx.beginPath(); ctx.moveTo(toX(x), 0); ctx.lineTo(toX(x), H); ctx.stroke();
    }
    for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax; y += yStep) {
      ctx.beginPath(); ctx.moveTo(0, toY(y)); ctx.lineTo(W, toY(y)); ctx.stroke();
    }

    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
    if (xMin <= 0 && xMax >= 0) { ctx.beginPath(); ctx.moveTo(toX(0), 0); ctx.lineTo(toX(0), H); ctx.stroke(); }
    if (yMin <= 0 && yMax >= 0) { ctx.beginPath(); ctx.moveTo(0, toY(0)); ctx.lineTo(W, toY(0)); ctx.stroke(); }

    functions.forEach(({ expr: fnExpr, color }) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      let started = false;
      for (let px = 0; px < W; px++) {
        const x = xMin + (px / W) * (xMax - xMin);
        const y = evalMathExpr(fnExpr, x);
        if (y !== null && y >= yMin && y <= yMax) {
          const sy = toY(y);
          if (!started) { ctx.moveTo(px, sy); started = true; }
          else ctx.lineTo(px, sy);
        } else {
          started = false;
        }
      }
      ctx.stroke();
    });
  }, [functions, range]);

  return (
    <div className="animate-fade-in">
      <ModeSwitcher />

      <div className="bg-calc-surface rounded-2xl p-3 mb-3 relative">
        <canvas
          ref={canvasRef}
          className="w-full h-64 md:h-80 rounded-lg cursor-grab active:cursor-grabbing"
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        />
        <button onClick={exportPng}
          className="absolute top-4 right-4 px-2 py-1 bg-calc-bg/80 rounded-lg text-xs text-calc-text-sec hover:text-calc-text">
          <FiDownload size={14} /> PNG
        </button>
        <div className="absolute bottom-4 left-4 text-[10px] text-calc-text-sec/60">
          Scroll to zoom • Drag to pan
        </div>
      </div>

      <div className="bg-calc-surface rounded-2xl p-3 mb-3">
        <div className="flex gap-2 mb-2">
          <input value={expr} onChange={e => setExpr(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addFunction()}
            placeholder={t('calc.fx')}
            className="flex-1 bg-calc-bg text-calc-text px-3 py-2 rounded-lg text-sm font-mono outline-none focus:ring-1 focus:ring-calc-accent" />
          <input type="color" value={color} onChange={e => setColor(e.target.value)}
            className="w-10 h-10 rounded cursor-pointer" />
          <button onClick={addFunction}
            className="btn-calc bg-calc-eq text-white px-3 rounded-lg text-sm font-bold">+</button>
        </div>

        {functions.length > 0 && (
          <div className="space-y-1 max-h-32 overflow-y-auto scrollbar-thin">
            {functions.map((fn, i) => (
              <div key={i} className="flex items-center gap-2 py-1 px-2 rounded-lg hover:bg-calc-bg">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: fn.color }} />
                <span className="text-xs font-mono text-calc-text flex-1 truncate">f(x) = {fn.expr}</span>
                <button onClick={() => removeFunction(i)} className="text-calc-del"><FiX size={14} /></button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-4 gap-2 mb-3">
        <label className="col-span-2 flex flex-col">
          <span className="text-xs text-calc-text-sec mb-0.5">{t('calc.xmin')}</span>
          <input type="number" value={range.xMin} onChange={e => setRange(p => ({...p, xMin: +e.target.value}))}
            className="bg-calc-surface text-calc-text px-2 py-1.5 rounded-lg text-sm" />
        </label>
        <label className="col-span-2 flex flex-col">
          <span className="text-xs text-calc-text-sec mb-0.5">{t('calc.xmax')}</span>
          <input type="number" value={range.xMax} onChange={e => setRange(p => ({...p, xMax: +e.target.value}))}
            className="bg-calc-surface text-calc-text px-2 py-1.5 rounded-lg text-sm" />
        </label>
        <label className="col-span-2 flex flex-col">
          <span className="text-xs text-calc-text-sec mb-0.5">{t('calc.ymin')}</span>
          <input type="number" value={range.yMin} onChange={e => setRange(p => ({...p, yMin: +e.target.value}))}
            className="bg-calc-surface text-calc-text px-2 py-1.5 rounded-lg text-sm" />
        </label>
        <label className="col-span-2 flex flex-col">
          <span className="text-xs text-calc-text-sec mb-0.5">{t('calc.ymax')}</span>
          <input type="number" value={range.yMax} onChange={e => setRange(p => ({...p, yMax: +e.target.value}))}
            className="bg-calc-surface text-calc-text px-2 py-1.5 rounded-lg text-sm" />
        </label>
      </div>
    </div>
  );
}
