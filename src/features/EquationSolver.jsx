import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { evalMathExpr } from '../calculators/utils/mathHelpers';

function solveLinear(a, b) {
  if (a === 0) return b === 0 ? { type: 'infinite' } : { type: 'noSolution' };
  return { type: 'oneRoot', roots: [-b / a] };
}

function solveQuadratic(a, b, c) {
  if (a === 0) return solveLinear(b, c);
  const disc = b * b - 4 * a * c;
  if (Math.abs(disc) < 1e-12) return { type: 'oneDouble', roots: [-b / (2 * a)] };
  if (disc > 0) {
    const sqrtDisc = Math.sqrt(disc);
    return { type: 'twoReal', roots: [(-b + sqrtDisc) / (2 * a), (-b - sqrtDisc) / (2 * a)] };
  }
  const real = -b / (2 * a);
  const imag = Math.sqrt(-disc) / (2 * a);
  return { type: 'twoComplex', roots: [], complex: `${real.toFixed(4)} ± ${imag.toFixed(4)}i`, real, imag };
}

function solveCubic(a, b, c, d) {
  if (a === 0) return solveQuadratic(b, c, d);
  const p = (3 * a * c - b * b) / (3 * a * a);
  const q = (2 * b * b * b - 9 * a * b * c + 27 * a * a * d) / (27 * a * a * a);
  const disc = q * q / 4 + p * p * p / 27;
  const roots = [];

  if (disc > 0) {
    const sqrtDisc = Math.sqrt(disc);
    const u = Math.cbrt(-q / 2 + sqrtDisc);
    const v = Math.cbrt(-q / 2 - sqrtDisc);
    roots.push(u + v - b / (3 * a));
    return { type: 'oneRoot', roots };
  } else if (Math.abs(disc) < 1e-12) {
    const u = Math.cbrt(-q / 2);
    roots.push(2 * u - b / (3 * a));
    roots.push(-u - b / (3 * a));
    return { type: 'threeRealEq', roots };
  } else {
    const r = Math.sqrt(-p * p * p / 27);
    const theta = Math.acos(-q / (2 * r));
    for (let k = 0; k < 3; k++) {
      roots.push(2 * Math.cbrt(r) * Math.cos((theta + 2 * k * Math.PI) / 3) - b / (3 * a));
    }
    return { type: 'threeReal', roots };
  }
}

function getExpr(a, b, c, d, type) {
  if (type === 'linear') return `${b}x + ${c}`;
  if (type === 'quadratic') return `${a}*x^2 + ${b}*x + ${c}`;
  return `${a}*x^3 + ${b}*x^2 + ${c}*x + ${d}`;
}

function Graph({ expr, roots }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !expr) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width = canvas.clientWidth;
    const H = canvas.height = canvas.clientHeight;

    ctx.clearRect(0, 0, W, H);

    const xMin = -10, xMax = 10, yMin = -10, yMax = 10;
    const xScale = W / (xMax - xMin);
    const yScale = H / (yMax - yMin);
    const toX = (x) => (x - xMin) * xScale;
    const toY = (y) => H - (y - yMin) * yScale;

    ctx.strokeStyle = '#475569'; ctx.lineWidth = 0.5;
    for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x++) {
      ctx.beginPath(); ctx.moveTo(toX(x), 0); ctx.lineTo(toX(x), H); ctx.stroke();
    }
    for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y++) {
      ctx.beginPath(); ctx.moveTo(0, toY(y)); ctx.lineTo(W, toY(y)); ctx.stroke();
    }

    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1;
    if (xMin <= 0 && xMax >= 0) { ctx.beginPath(); ctx.moveTo(toX(0), 0); ctx.lineTo(toX(0), H); ctx.stroke(); }
    if (yMin <= 0 && yMax >= 0) { ctx.beginPath(); ctx.moveTo(0, toY(0)); ctx.lineTo(W, toY(0)); ctx.stroke(); }

    ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 2.5;
    ctx.beginPath();
    let started = false;
    for (let px = 0; px < W; px++) {
      const x = xMin + (px / W) * (xMax - xMin);
      const y = evalMathExpr(expr, x);
      if (y !== null && y >= yMin && y <= yMax) {
        if (!started) { ctx.moveTo(px, toY(y)); started = true; }
        else ctx.lineTo(px, toY(y));
      } else { started = false; }
    }
    ctx.stroke();

    if (roots?.length) {
      roots.forEach(r => {
        if (typeof r === 'number' && r >= xMin && r <= xMax) {
          const v = evalMathExpr(expr, r);
          if (v !== null) {
            ctx.fillStyle = '#ef4444';
            ctx.beginPath(); ctx.arc(toX(r), toY(v), 5, 0, Math.PI * 2); ctx.fill();
          }
        }
      });
    }
  }, [expr, roots]);

  return <canvas ref={canvasRef} className="w-full h-48 rounded-lg" />;
}

const solTypes = ['infinite', 'noSolution', 'oneRoot', 'oneDouble', 'twoReal', 'twoComplex', 'threeReal', 'threeRealEq'];

export default function EquationSolver() {
  const { t } = useTranslation();
  const [type, setType] = useState('quadratic');
  const [coeffs, setCoeffs] = useState({ a: '1', b: '0', c: '-1', d: '0' });
  const [result, setResult] = useState(null);

  const solve = () => {
    const a = parseFloat(coeffs.a) || 0;
    const b = parseFloat(coeffs.b) || 0;
    const c = parseFloat(coeffs.c) || 0;
    const d = parseFloat(coeffs.d) || 0;
    let sol;
    switch (type) {
      case 'linear': sol = solveLinear(b, c); break;
      case 'quadratic': sol = solveQuadratic(a, b, c); break;
      case 'cubic': sol = solveCubic(a, b, c, d); break;
      default: sol = null;
    }
    setResult({ ...sol, expr: getExpr(a, b, c, d, type) });
  };

  const labels = {
    linear: { fields: [{ key: 'b', label: 'a (coefficient of x)' }, { key: 'c', label: 'b (constant)' }], form: 'ax + b = 0' },
    quadratic: { fields: [{ key: 'a', label: 'a (x²)' }, { key: 'b', label: 'b (x)' }, { key: 'c', label: 'c (constant)' }], form: 'ax² + bx + c = 0' },
    cubic: { fields: [{ key: 'a', label: 'a (x³)' }, { key: 'b', label: 'b (x²)' }, { key: 'c', label: 'c (x)' }, { key: 'd', label: 'd (constant)' }], form: 'ax³ + bx² + cx + d = 0' },
  };

  const current = labels[type];

  const typeLabel = (key) => {
    const map = {
      oneRoot: t('tools.oneRoot'), twoReal: t('tools.twoReal'), twoComplex: t('tools.twoComplex'),
      threeReal: t('tools.threeReal'), threeRealEq: t('tools.threeRealEq'),
      infinite: t('tools.infinite'), noSolution: t('tools.noSolution'), oneDouble: t('tools.oneDouble')
    };
    return map[key] || key;
  };

  return (
    <div className="animate-fade-in p-1">
      <div className="bg-calc-surface rounded-2xl p-4 shadow-sm">
        <h2 className="font-bold text-calc-text mb-3">{t('tools.eqTitle')}</h2>

        <div className="flex gap-1.5 mb-3">
          {['linear', 'quadratic', 'cubic'].map(k => (
            <button key={k} onClick={() => { setType(k); setResult(null); }}
              className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${
                type === k ? 'bg-calc-accent text-white' : 'bg-calc-bg text-calc-text-sec'
              }`}>{t(`tools.${k}`)}</button>
          ))}
        </div>

        <div className="text-center text-calc-text-sec text-xs mb-3 font-mono">{current.form}</div>

        <div className="grid grid-cols-2 gap-2 mb-3">
          {current.fields.map(f => (
            <div key={f.key}>
              <label className="text-[10px] text-calc-text-sec">{f.label}</label>
              <input type="number" value={coeffs[f.key]} onChange={e => setCoeffs({...coeffs, [f.key]: e.target.value})}
                className="w-full bg-calc-bg text-calc-text px-3 py-2 rounded-xl text-sm outline-none" />
            </div>
          ))}
        </div>

        <button onClick={solve}
          className="w-full py-2.5 bg-calc-eq text-white rounded-xl font-bold text-sm hover:brightness-110 transition-all">{t('tools.solve')}</button>

        {result && (
          <div className="mt-3 space-y-3 animate-bounce-in">
            {result.expr && <Graph expr={result.expr} roots={result.roots} />}

            <div className="p-3 bg-calc-bg rounded-xl">
              <div className="text-sm font-medium text-calc-accent mb-2">{typeLabel(result.type)}</div>
              {result.roots?.length > 0 && result.roots.map((r, i) => (
                <div key={i} className="font-mono text-calc-text text-sm">
                  x<sub>{i + 1}</sub> = {typeof r === 'number' ? (Number.isInteger(r) ? r : r.toFixed(6)) : r}
                </div>
              ))}
              {result.complex && <div className="font-mono text-calc-text text-sm">{result.complex}</div>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
