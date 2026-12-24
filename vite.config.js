import { defineConfig } from 'vite';
import { renderChart } from './src/chart.js';

// The chart is written into the HTML at build time, so it works without JavaScript.
export default defineConfig({
  plugins: [
    {
      name: 'stint-chart',
      transformIndexHtml: (html) => html.replace('<!-- stint-chart -->', renderChart(new Date())),
    },
  ],
});
