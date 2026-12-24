import { lanes, span } from './career.js';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const months = (ym) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
};
const start = months(span.from);
const length = months(span.to) + 1 - start;
const clamp = (x) => Math.min(1, Math.max(0, x));

export const toFraction = (ym, after = 0) => (months(ym) + after - start) / length;
export const nowFraction = (date) =>
  clamp((date.getFullYear() * 12 + date.getMonth() + date.getDate() / 31 - start) / length);
/** How much of a stint has been run, 0 to 1. */
export const runFraction = (from, to, now) => clamp((now - from) / (to - from));

const spoken = (ym) => `${MONTHS[months(ym) % 12]} ${Math.floor(months(ym) / 12)}`;
const n = (x) => x.toFixed(4);

function stint(s, now) {
  const a = toFraction(s.from);
  const b = s.to ? toFraction(s.to, 1) : 1;
  const dates = s.to ? `${spoken(s.from)} to ${spoken(s.to)}` : `From ${spoken(s.from)}`;
  return `<li class="stint${s.end ? ' at-end' : ''}" style="--a:${n(a)};--b:${n(b)};--run:${n(runFraction(a, b, now))}" data-a="${n(a)}" data-b="${n(b)}">
<a href="${s.href}"><span class="bar"></span><span class="label">${s.label}</span><span class="tip">${s.detail}<br>${dates}</span></a></li>`;
}

function point(p) {
  const a = toFraction(p.at, 0.5);
  return `<li class="point${p.end ? ' at-end' : ''}" style="--a:${n(a)};--b:${n(a)}">
<a href="${p.href}"${p.label ? '' : ` aria-label="${p.detail}"`}><span class="dot"></span>${p.label ? `<span class="label">${p.label}</span>` : ''}<span class="tip">${p.detail}<br>${p.when ?? spoken(p.at)}</span></a></li>`;
}

export function renderChart(date) {
  const now = nowFraction(date);
  const first = Number(span.from.slice(0, 4)) + 1;
  const last = Number(span.to.slice(0, 4));
  const years = [];
  for (let y = first; y <= last; y++) years.push(`<span style="--a:${n(toFraction(`${y}-01`))}">${y}</span>`);
  const rows = lanes.map((l) => `<div class="lane ${l.id}"><h3>${l.name}</h3><ul>${(l.stints ?? []).map((s) => stint(s, now)).join('')}${(l.points ?? []).map(point).join('')}</ul></div>`);
  return `<div class="chart" id="chart" style="--now:${n(now)}">
<div class="years" aria-hidden="true">${years.join('')}</div>
<div class="today" aria-hidden="true"><span>Today</span></div>
${rows.join('\n')}
</div>`;
}
