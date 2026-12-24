import '@fontsource-variable/archivo/wdth.css';
import './style.css';
import { nowFraction, runFraction } from './chart.js';

// The page is built once but read later, so move "today" to the reader's date.
const today = new Date();
const chart = document.getElementById('chart');
const now = nowFraction(today);
chart.style.setProperty('--now', now);
for (const el of chart.querySelectorAll('.stint')) {
  el.style.setProperty('--run', runFraction(Number(el.dataset.a), Number(el.dataset.b), now));
}

// <span data-from="2027-01-11" data-then="...">: text that changes once a date has passed.
for (const el of document.querySelectorAll('[data-from]')) {
  if (today >= new Date(el.dataset.from)) el.textContent = el.dataset.then;
}
