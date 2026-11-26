// NusaStat router: hash routes, one page each, every control wired.
//   #/                overview (population + GDP charts, explore cards)
//   #/population      population + age structure
//   #/economy         GDP growth / inflation switcher, sector shares
//   #/employment      unemployment + poverty
//   #/health          HDI, life expectancy, schooling
//   #/regions         searchable, sortable province table + chart
//   #/trade           exports, imports, surplus
//   #/sources         sources and methods
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import {
  AGE_STRUCTURE,
  GDP_GROWTH,
  GDP_SECTORS,
  HDI_SERIES,
  INFLATION,
  POPULATION_SERIES,
  POVERTY,
  PROVINCES,
  TRADE,
  UNEMPLOYMENT,
} from './data.js';
import { barChart, donutChart, hbarChart, lineChart } from './charts.js';
import { economy, employment, health, home, missing, population, regions, sources, trade } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.main-nav a')];

const ROUTES = {
  '': { view: home, title: 'NusaStat — Indonesia in Numbers', draw: drawHome },
  'population': { view: population, title: 'Population | NusaStat', draw: drawPopulation },
  'economy': { view: economy, title: 'Economy | NusaStat', draw: drawEconomy },
  'employment': { view: employment, title: 'Jobs & Poverty | NusaStat', draw: drawEmployment },
  'health': { view: health, title: 'Health & Education | NusaStat', draw: drawHealth },
  'regions': { view: regions, title: 'Regions | NusaStat', draw: drawRegions },
  'trade': { view: trade, title: 'Trade & Money | NusaStat', draw: drawTrade },
  'sources': { view: sources, title: 'Sources & Methods | NusaStat', draw: () => {} },
};

function drawHome() {
  lineChart(document.getElementById('popChart'), POPULATION_SERIES, { unit: 'm', decimals: 1 });
  barChart(document.getElementById('gdpChart'), GDP_GROWTH, { unit: '%', decimals: 2 });
}

function drawPopulation() {
  lineChart(document.getElementById('popLine'), POPULATION_SERIES, { unit: 'm', decimals: 1 });
  donutChart(
    document.getElementById('ageDonut'),
    AGE_STRUCTURE.map((a) => ({ label: a.group, value: a.share })),
    { center: '2024' },
  );
}

function drawEconomy() {
  const chart = document.getElementById('econChart');
  const caption = document.getElementById('econCaption');
  const switcher = document.getElementById('econSwitch');
  const draw = (metric) => {
    if (metric === 'inflation') {
      barChart(chart, INFLATION, { unit: '%', decimals: 2, color: '#e8a33d' });
      caption.textContent = 'Consumer-price inflation, December year on year, percent. Source: BPS.';
    } else {
      barChart(chart, GDP_GROWTH, { unit: '%', decimals: 2 });
      caption.textContent = 'Annual change in real GDP, percent. Source: BPS.';
    }
  };
  draw('growth');
  switcher.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-metric]');
    if (!button) return;
    switcher.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === button));
    draw(button.dataset.metric);
  });
  donutChart(
    document.getElementById('sectorDonut'),
    GDP_SECTORS.map((s) => ({ label: s.sector, value: s.share })),
    { center: 'GDP 2024' },
  );
}

function drawEmployment() {
  lineChart(document.getElementById('unempChart'), UNEMPLOYMENT, { unit: '%', decimals: 2, color: '#d95f43' });
  lineChart(document.getElementById('povertyChart'), POVERTY, { unit: '%', decimals: 2 });
}

function drawHealth() {
  lineChart(document.getElementById('hdiChart'), HDI_SERIES, { unit: '', decimals: 2, color: '#5b8c5a' });
}

function drawRegions() {
  const search = document.getElementById('provSearch');
  const sort = document.getElementById('provSort');
  const table = document.getElementById('provTable');
  const count = document.getElementById('provCount');
  const chart = document.getElementById('provChart');

  const visible = () => {
    const q = search.value.trim().toLowerCase();
    let rows = PROVINCES.filter((p) => p.name.toLowerCase().includes(q));
    if (sort.value === 'name') rows = [...rows].sort((a, b) => a.name.localeCompare(b.name));
    else if (sort.value === 'density') rows = [...rows].sort((a, b) => b.density - a.density);
    else rows = [...rows].sort((a, b) => b.population - a.population);
    return rows;
  };

  const render = () => {
    const rows = visible();
    table.querySelector('tbody').innerHTML = rows
      .map(
        (p) => `<tr><td>${p.name}</td><td>${p.capital}</td><td class="num">${p.population.toFixed(2)}</td><td class="num">${p.density.toLocaleString('en-US')}</td></tr>`,
      )
      .join('') || '<tr><td colspan="4">No province matches that search.</td></tr>';
    count.textContent = `${rows.length} of ${PROVINCES.length} provinces shown`;
    hbarChart(
      chart,
      rows.map((p) => ({ label: p.name, value: p.population })),
      { unit: 'm', decimals: 2, height: Math.max(160, rows.length * 34 + 20) },
    );
  };

  search.addEventListener('input', render);
  sort.addEventListener('change', render);
  render();
}

function drawTrade() {
  hbarChart(
    document.getElementById('tradeChart'),
    [
      { label: 'Exports', value: TRADE.exports },
      { label: 'Imports', value: TRADE.imports },
      { label: 'Surplus', value: TRADE.surplus },
    ],
    { unit: ' bn US$', decimals: 1, height: 180 },
  );
}

function render() {
  window.__shotReady = false;
  const path = location.hash.replace(/^#/, '') || '/';
  const key = path === '/' ? '' : path.slice(1);
  const route = ROUTES[key];
  if (!route) {
    document.title = 'Page not found | NusaStat';
    app.innerHTML = missing();
  } else {
    document.title = route.title;
    app.innerHTML = route.view();
    route.draw();
  }
  navLinks.forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === `#/${key}`);
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
