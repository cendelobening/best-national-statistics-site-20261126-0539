// NusaStat charts: small vanilla-canvas chart helpers. No libraries.
// Every chart draws from the data in data.js, scales for the device pixel
// ratio so it stays crisp, and shows a hover tooltip with the exact value.
// Each chart is paired with a data table in the page, so the figures are
// readable with or without the canvas.

const INK = '#1c2733';
const MUTED = '#5d6d7a';
const TEAL = '#0e7c7b';
const NAVY = '#0e2a3f';
const AMBER = '#e8a33d';
const CORAL = '#d95f43';
const GRID = '#dfe6e9';

function setupCanvas(canvas, heightCss) {
  const dpr = window.devicePixelRatio || 1;
  const widthCss = canvas.clientWidth || canvas.parentElement.clientWidth || 640;
  canvas.style.height = `${heightCss}px`;
  canvas.width = Math.round(widthCss * dpr);
  canvas.height = Math.round(heightCss * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width: widthCss, height: heightCss };
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.floor(min / size) * size;
  const end = Math.ceil(max / size) * size;
  const ticks = [];
  for (let v = start; v <= end + size * 0.001; v += size) ticks.push(v);
  return ticks;
}

function fmt(v, decimals) {
  return decimals === 0 ? String(Math.round(v)) : v.toFixed(decimals);
}

function attachTooltip(canvas, points) {
  // points: [{x, y, label, value}] in CSS pixels.
  let tip = canvas.parentElement.querySelector('.chart-tip');
  if (!tip) {
    tip = document.createElement('div');
    tip.className = 'chart-tip';
    tip.hidden = true;
    canvas.parentElement.appendChild(tip);
  }
  canvas.addEventListener('mousemove', (event) => {
    const rect = canvas.getBoundingClientRect();
    const mx = event.clientX - rect.left;
    const my = event.clientY - rect.top;
    let best = null;
    let bestDist = 28;
    for (const p of points) {
      const d = Math.hypot(p.x - mx, p.y - my);
      if (d < bestDist) { best = p; bestDist = d; }
    }
    if (!best) { tip.hidden = true; return; }
    tip.textContent = `${best.label}: ${best.value}`;
    tip.hidden = false;
    tip.style.left = `${Math.min(Math.max(best.x + 10, 4), rect.width - 150)}px`;
    tip.style.top = `${Math.max(best.y - 14, 4)}px`;
  });
  canvas.addEventListener('mouseleave', () => { tip.hidden = true; });
}

function axes(ctx, pad, width, height, yTicks, yLabel, formatTick) {
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = MUTED;
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (const t of yTicks) {
    const y = pad.top + ((yTicks[yTicks.length - 1] - t) / (yTicks[yTicks.length - 1] - yTicks[0] || 1)) * (height - pad.top - pad.bottom);
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.fillText(formatTick(t), pad.left - 8, y);
  }
  if (yLabel) {
    ctx.textAlign = 'right';
    ctx.fillText(yLabel, width - pad.right, 12);
  }
}

// A line chart with points. series: [{year, value}], decimals for labels.
export function lineChart(canvas, series, options) {
  const { unit = '', decimals = 2, color = TEAL, height = 260 } = options || {};
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  const pad = { left: 56, right: 16, top: 24, bottom: 30 };
  const values = series.map((s) => s.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) { min -= 1; max += 1; }
  // Pad the range so points never touch the frame. A line chart is read
  // from its slope, so the axis follows the data instead of forcing zero
  // (bars, by contrast, keep their zero baseline in barChart below).
  const padSpan = (max - min) * 0.15;
  min -= padSpan;
  max += padSpan;
  const ticks = niceTicks(min, max, 4);
  const lo = ticks[0];
  const hi = ticks[ticks.length - 1];
  const xAt = (i) => pad.left + (i / (series.length - 1)) * (width - pad.left - pad.right);
  const yAt = (v) => pad.top + ((hi - v) / (hi - lo)) * (h - pad.top - pad.bottom);
  axes(ctx, pad, width, h, ticks, unit, (t) => fmt(t, decimals));
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  series.forEach((s, i) => { if (i === 0) ctx.moveTo(xAt(i), yAt(s.value)); else ctx.lineTo(xAt(i), yAt(s.value)); });
  ctx.stroke();
  const points = [];
  series.forEach((s, i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(s.value), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(s.value), 1.8, 0, Math.PI * 2);
    ctx.fill();
    points.push({ x: xAt(i), y: yAt(s.value), label: String(s.year), value: `${fmt(s.value, decimals)}${unit}` });
  });
  ctx.fillStyle = INK;
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  series.forEach((s, i) => ctx.fillText(String(s.year), xAt(i), h - 20));
  attachTooltip(canvas, points);
}

// A vertical bar chart. series: [{year, value}].
export function barChart(canvas, series, options) {
  const { unit = '', decimals = 2, color = TEAL, negativeColor = CORAL, height = 260 } = options || {};
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  const pad = { left: 56, right: 16, top: 24, bottom: 30 };
  const values = series.map((s) => s.value);
  const min = Math.min(0, ...values);
  const max = Math.max(...values);
  const ticks = niceTicks(min, max, 4);
  const lo = ticks[0];
  const hi = ticks[ticks.length - 1];
  const slot = (width - pad.left - pad.right) / series.length;
  const barW = Math.min(52, slot * 0.62);
  const xAt = (i) => pad.left + slot * i + slot / 2;
  const yAt = (v) => pad.top + ((hi - v) / (hi - lo)) * (h - pad.top - pad.bottom);
  axes(ctx, pad, width, h, ticks, unit, (t) => fmt(t, decimals));
  const zeroY = yAt(0);
  const points = [];
  series.forEach((s, i) => {
    const y = yAt(s.value);
    ctx.fillStyle = s.value < 0 ? negativeColor : color;
    const top = Math.min(y, zeroY);
    const bh = Math.max(1, Math.abs(zeroY - y));
    ctx.fillRect(xAt(i) - barW / 2, top, barW, bh);
    points.push({ x: xAt(i), y, label: String(s.year), value: `${fmt(s.value, decimals)}${unit}` });
  });
  ctx.fillStyle = INK;
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  series.forEach((s, i) => ctx.fillText(String(s.year), xAt(i), h - 20));
  attachTooltip(canvas, points);
}

// Horizontal bars for ranked categories: [{label, value, note}].
export function hbarChart(canvas, rows, options) {
  const { unit = '', decimals = 1, color = TEAL, height = 300 } = options || {};
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  const pad = { left: 150, right: 64, top: 10, bottom: 10 };
  const max = Math.max(...rows.map((r) => r.value));
  const rowH = (h - pad.top - pad.bottom) / rows.length;
  const barH = Math.min(22, rowH * 0.55);
  const points = [];
  rows.forEach((r, i) => {
    const y = pad.top + rowH * i + (rowH - barH) / 2;
    const w = ((width - pad.left - pad.right) * r.value) / max;
    ctx.fillStyle = i === 0 ? AMBER : color;
    ctx.fillRect(pad.left, y, w, barH);
    ctx.fillStyle = INK;
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(r.label, pad.left - 8, y + barH / 2);
    ctx.textAlign = 'left';
    ctx.fillText(`${fmt(r.value, decimals)}${unit}`, pad.left + w + 8, y + barH / 2);
    points.push({ x: pad.left + w / 2, y: y + barH / 2, label: r.label, value: `${fmt(r.value, decimals)}${unit}` });
  });
  attachTooltip(canvas, points);
}

// A donut chart with a centre label. slices: [{label, value}].
export function donutChart(canvas, slices, options) {
  const { center = '', height = 260 } = options || {};
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  const palette = [TEAL, NAVY, AMBER, CORAL, '#5b8c5a', '#8a7ca8'];
  const total = slices.reduce((a, s) => a + s.value, 0);
  const cx = width / 2;
  const cy = h / 2;
  const r = Math.min(width, h) / 2 - 14;
  let angle = -Math.PI / 2;
  const points = [];
  slices.forEach((s, i) => {
    const sweep = (s.value / total) * Math.PI * 2;
    ctx.fillStyle = palette[i % palette.length];
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, angle, angle + sweep);
    ctx.closePath();
    ctx.fill();
    const mid = angle + sweep / 2;
    points.push({
      x: cx + Math.cos(mid) * r * 0.75,
      y: cy + Math.sin(mid) * r * 0.75,
      label: s.label,
      value: `${s.value.toFixed(1)}%`,
    });
    angle += sweep;
  });
  ctx.fillStyle = '#f7f3ec';
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(center, cx, cy);
  attachTooltip(canvas, points);
}
