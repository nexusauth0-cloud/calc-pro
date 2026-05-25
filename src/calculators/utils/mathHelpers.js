export function compileMathExpr(expr) {
  const fnMap = {
    'sin': 'Math.sin', 'cos': 'Math.cos', 'tan': 'Math.tan',
    'asin': 'Math.asin', 'acos': 'Math.acos', 'atan': 'Math.atan',
    'sinh': 'Math.sinh', 'cosh': 'Math.cosh', 'tanh': 'Math.tanh',
    'log': 'Math.log10', 'ln': 'Math.log', 'log2': 'Math.log2',
    'sqrt': 'Math.sqrt', 'cbrt': 'Math.cbrt',
    'abs': 'Math.abs', 'floor': 'Math.floor', 'ceil': 'Math.ceil',
    'round': 'Math.round', 'exp': 'Math.exp', 'sign': 'Math.sign',
  };

  let s = expr
    .replace(/\^/g, '**')
    .replace(/\bpi\b/g, 'Math.PI')
    .replace(/\be\b/g, 'Math.E');

  for (const [fn, js] of Object.entries(fnMap)) {
    const regex = new RegExp(`\\b${fn}(?=\\s*\\()`, 'gi');
    s = s.replace(regex, js);
  }

  return s;
}

export function evalMathExpr(expr, x) {
  try {
    const compiled = compileMathExpr(expr);
    const fn = new Function('x', `"use strict"; return (${compiled});`);
    const result = fn(x);
    return typeof result === 'number' && isFinite(result) ? result : null;
  } catch { return null; }
}

export function formatNumber(num) {
  if (num === null || num === undefined || isNaN(num)) return '0';
  if (typeof num === 'string') return num;
  const parts = parseFloat(num.toFixed(10)).toString().split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
}
