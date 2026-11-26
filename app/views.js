// NusaStat views: HTML for each page, built from the data in data.js.
// Every figure shown carries its source and year next to it. Charts are
// canvases that main.js draws after the page is in the document; every
// chart is paired with a table of the same numbers.

import {
  AGE_STRUCTURE,
  COUNTRY,
  GDP_EXPENDITURE,
  GDP_GROWTH,
  GDP_SECTORS,
  HDI_SERIES,
  HEADLINE,
  HEALTH_EDUCATION,
  INFLATION,
  LABOUR_FACTS,
  METHOD_NOTE,
  POPULATION_SERIES,
  POVERTY,
  PROVINCES,
  SOURCES,
  TRADE,
  TRADE_FACTS,
  UNEMPLOYMENT,
} from './data.js';

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function statCards(list) {
  return `<div class="stat-grid">${list
    .map(
      (s) => `<div class="stat-card">
  <div class="label">${escape(s.label)}</div>
  <div class="value">${escape(s.value)}</div>
  <div class="detail">${escape(s.detail || '')}</div>
  <div class="source">Source: ${escape(s.source)}</div>
</div>`,
    )
    .join('')}</div>`;
}

function seriesTable(series, valueLabel, unit) {
  const rows = series
    .map(
      (s) =>
        `<tr><td>${s.year}</td><td class="num">${s.value.toFixed(2)}${unit}</td>${
          s.note ? `<td>${escape(s.note)}</td>` : ''
        }</tr>`,
    )
    .join('');
  return `<div class="table-scroll"><table class="data">
<thead><tr><th>Year</th><th class="num">${escape(valueLabel)}</th>${
    series[0] && series[0].note ? '<th>Note</th>' : ''
  }</tr></thead>
<tbody>${rows}</tbody></table></div>`;
}

function factList(list) {
  return `<ul class="fact-list">${list
    .map(
      (f) => `<li><span>${escape(f.label)}<span class="s">Source: ${escape(f.source)}</span></span><span class="v">${escape(f.value)}</span></li>`,
    )
    .join('')}</ul>`;
}

function chartCard(id, title, note, height) {
  return `<div class="card">
<h3>${escape(title)}</h3>
<div class="chart-wrap"><canvas id="${id}" height="${height || 260}" aria-label="${escape(title)}"></canvas></div>
<p class="chart-note">${escape(note)}</p>
</div>`;
}

function sourceLine(text) {
  return `<p class="source-line">Source: ${escape(text)}</p>`;
}

// ---------------- home ----------------
export function home() {
  return `
<section class="hero">
  <h1>Indonesia in numbers</h1>
  <p class="lede">Population, economy, jobs, health and education for the world's fourth most populous country — every figure with its source and year.</p>
  <div class="hero-facts">
    <div><strong>${escape(COUNTRY.areaKm2)} km²</strong>land area</div>
    <div><strong>${COUNTRY.provinces}</strong>provinces</div>
    <div><strong>${escape(COUNTRY.islands)}</strong>islands</div>
    <div><strong>${escape(COUNTRY.currency)}</strong>currency</div>
  </div>
</section>

${statCards(HEADLINE)}

<div class="two-col">
  ${chartCard('popChart', 'Population, 2010–2024', 'BPS census counts for 2010 and 2020, intercensal survey for 2015, mid-year projection for 2024. Hover a point for the exact value.')}
  ${chartCard('gdpChart', 'Real GDP growth, 2019–2024', 'Annual change in real GDP, percent. The 2020 bar is negative: the pandemic year. Source: BPS.')}
</div>

<h2>Explore the statistics</h2>
<div class="explore-grid">
  <a class="explore-card" href="#/population"><span class="emoji">👥</span><h3>Population</h3><p>281.6 million people, age structure and the ten largest provinces.</p><span class="go">Open population →</span></a>
  <a class="explore-card" href="#/economy"><span class="emoji">📈</span><h3>Economy</h3><p>GDP growth, inflation and what the economy is made of.</p><span class="go">Open economy →</span></a>
  <a class="explore-card" href="#/employment"><span class="emoji">💼</span><h3>Jobs &amp; poverty</h3><p>Unemployment, the labour force and the poverty rate since 2019.</p><span class="go">Open jobs →</span></a>
  <a class="explore-card" href="#/health"><span class="emoji">🏥</span><h3>Health &amp; education</h3><p>Life expectancy, schooling and the Human Development Index.</p><span class="go">Open health →</span></a>
  <a class="explore-card" href="#/regions"><span class="emoji">🗺️</span><h3>Regions</h3><p>Search and sort the ten most populous provinces.</p><span class="go">Open regions →</span></a>
  <a class="explore-card" href="#/trade"><span class="emoji">🚢</span><h3>Trade &amp; money</h3><p>Exports, imports, the trade surplus and foreign reserves.</p><span class="go">Open trade →</span></a>
</div>

<div class="card">
  <h3>About these numbers</h3>
  <p>Every figure on this site is a published statistic, shown with the body that published it and the year it refers to. The full list of sources and the methods note are on the <a href="#/sources">Sources &amp; methods</a> page. This site is an independent presentation of public statistics and is not affiliated with any of the sources.</p>
</div>`;
}

// ---------------- population ----------------
export function population() {
  return `
<p class="kicker">People</p>
<h1>Population</h1>
<p class="lede">Indonesia had 281.6 million people in mid-2024 (BPS projection) — the fourth largest population in the world — spread over more than 17,000 islands.</p>

${statCards([
  { label: 'Population, mid-2024', value: '281.6 million', detail: 'BPS projection', source: 'BPS, 2024' },
  { label: 'Population, 2020 census', value: '270.20 million', detail: 'Population Census', source: 'BPS, 2020' },
  { label: 'Growth, 2020–2024', value: '+4.2%', detail: 'about 1.0% a year', source: 'BPS, 2024' },
  { label: 'Population density', value: '148 per km²', detail: 'land area 1,904,569 km²', source: 'BPS, 2024' },
])}

<div class="two-col">
  ${chartCard('popLine', 'Population 2010–2024 (millions)', 'Census counts for 2010 and 2020, intercensal survey for 2015, projection for 2024. Source: BPS.')}
  ${chartCard('ageDonut', 'Age structure, 2024', 'Share of the population in each age band, approximate. Source: BPS, 2024.')}
</div>

<div class="card">
  <h3>Population by year</h3>
  ${seriesTable(POPULATION_SERIES, 'Population (millions)', '')}
  ${sourceLine('BPS: Population Census 2010 and 2020, Intercensal Population Survey 2015, mid-year projection 2024.')}
</div>

<div class="callout"><strong>What this means:</strong> about 69% of Indonesians are of working age (15–64). That working-age bulge is the demographic dividend the economy is built on — and the reason jobs and education dominate the statistics that follow.</div>`;
}

// ---------------- economy ----------------
export function economy() {
  return `
<p class="kicker">Money</p>
<h1>Economy</h1>
<p class="lede">Indonesia's economy grew 5.03% in 2024, with GDP of Rp 22,139 trillion — about US$1,396 billion — making it the largest economy in Southeast Asia.</p>

${statCards([
  { label: 'GDP, 2024', value: 'Rp 22,139 trillion', detail: 'US$1,396 billion', source: 'BPS / World Bank, 2024' },
  { label: 'GDP per capita, 2024', value: 'US$4,926', detail: 'Rp 78.62 million', source: 'BPS / World Bank, 2024' },
  { label: 'Real growth, 2024', value: '5.03%', detail: 'year on year', source: 'BPS, 2024' },
  { label: 'Inflation, Dec 2024', value: '1.57%', detail: 'year on year', source: 'BPS, 2024' },
])}

<div class="card">
  <h3>Pick a series</h3>
  <div class="controls" role="group" aria-label="Choose indicator">
    <div class="segmented" id="econSwitch">
      <button type="button" data-metric="growth" class="active">GDP growth</button>
      <button type="button" data-metric="inflation">Inflation</button>
    </div>
    <span class="muted small" id="econCaption">Annual change in real GDP, percent. Source: BPS.</span>
  </div>
  <div class="chart-wrap"><canvas id="econChart" height="260" aria-label="Economy chart"></canvas></div>
  <p class="chart-note">Use the buttons to switch between GDP growth and inflation. Hover a bar for the exact value.</p>
</div>

<div class="two-col">
  ${chartCard('sectorDonut', 'What the economy is made of, 2024', 'Share of current-price GDP by industry. Source: BPS, 2024.')}
  <div class="card">
    <h3>GDP by industry, 2024</h3>
    <div class="table-scroll"><table class="data">
      <thead><tr><th>Industry</th><th class="num">Share of GDP</th></tr></thead>
      <tbody>${GDP_SECTORS.map((s) => `<tr><td>${escape(s.sector)}</td><td class="num">${s.share.toFixed(2)}%</td></tr>`).join('')}</tbody>
    </table></div>
    ${sourceLine('BPS, 2024. Shares are of GDP at current prices.')}
  </div>
</div>

<div class="card">
  <h3>GDP growth and inflation by year</h3>
  <div class="table-scroll"><table class="data">
    <thead><tr><th>Year</th><th class="num">GDP growth</th><th class="num">Inflation (Dec, yoy)</th></tr></thead>
    <tbody>${GDP_GROWTH.map((g, i) => `<tr><td>${g.year}</td><td class="num">${g.value.toFixed(2)}%</td><td class="num">${INFLATION[i].value.toFixed(2)}%</td></tr>`).join('')}</tbody>
  </table></div>
  ${sourceLine('BPS, 2019–2024.')}
</div>

<div class="card">
  <h3>GDP by expenditure, 2024</h3>
  <div class="table-scroll"><table class="data">
    <thead><tr><th>Component</th><th class="num">Share of GDP</th></tr></thead>
    <tbody>${GDP_EXPENDITURE.map((e) => `<tr><td>${escape(e.item)}</td><td class="num">${e.share > 0 ? '' : '−'}${Math.abs(e.share).toFixed(2)}%</td></tr>`).join('')}</tbody>
  </table></div>
  ${sourceLine('BPS, 2024. Household consumption is more than half of GDP.')}
</div>`;
}

// ---------------- employment ----------------
export function employment() {
  return `
<p class="kicker">Work</p>
<h1>Jobs &amp; poverty</h1>
<p class="lede">Unemployment fell to 4.76% in August 2024 — the lowest since 2019 — and the poverty rate fell to 8.57% in September 2024, its lowest ever recorded.</p>

${statCards([
  { label: 'Unemployment, Aug 2024', value: '4.76%', detail: '7.24 million people', source: 'BPS, Aug 2024' },
  { label: 'Labour force, Aug 2024', value: '152.11 million', detail: 'participation 70.63%', source: 'BPS, Aug 2024' },
  { label: 'Poverty rate, Sep 2024', value: '8.57%', detail: '24.06 million people', source: 'BPS, Sep 2024' },
  { label: 'Informal workers', value: '59.17%', detail: 'of all employed', source: 'BPS, Aug 2024' },
])}

<div class="two-col">
  ${chartCard('unempChart', 'Open unemployment rate, 2019–2024 (%)', 'August round each year. The 2020 spike is the pandemic year. Source: BPS.')}
  ${chartCard('povertyChart', 'Poverty rate, 2019–2024 (%)', 'September round each year (March for 2019). Source: BPS.')}
</div>

<div class="card">
  <h3>Unemployment and poverty by year</h3>
  <div class="table-scroll"><table class="data">
    <thead><tr><th>Year</th><th class="num">Unemployment</th><th class="num">Poverty</th></tr></thead>
    <tbody>${UNEMPLOYMENT.map((u, i) => `<tr><td>${u.year}</td><td class="num">${u.value.toFixed(2)}%</td><td class="num">${POVERTY[i].value.toFixed(2)}%</td></tr>`).join('')}</tbody>
  </table></div>
  ${sourceLine('BPS, 2019–2024. Unemployment: August round. Poverty: September round.')}
</div>

<div class="card">
  <h3>Labour market in brief</h3>
  ${factList(LABOUR_FACTS)}
</div>

<div class="callout"><strong>Read it together:</strong> unemployment and poverty both fell after the 2020 peak, but nearly six in ten workers are still informal — no contract, no social security — which is why the headline rates only tell half the story.</div>`;
}

// ---------------- health & education ----------------
export function health() {
  return `
<p class="kicker">People</p>
<h1>Health &amp; education</h1>
<p class="lede">Indonesians live longer and study longer than a generation ago: life expectancy reached 74.04 years in 2024 and the Human Development Index reached 75.02.</p>

${statCards([
  { label: 'Life expectancy, 2024', value: '74.04 years', detail: 'at birth', source: 'BPS, 2024' },
  { label: 'Human Development Index', value: '75.02', detail: 'high human development', source: 'BPS, 2024' },
  { label: 'Mean years of schooling', value: '9.00 years', detail: 'population aged 25+', source: 'BPS, 2024' },
  { label: 'Internet users, 2024', value: '221.6 million', detail: '79.5% of the population', source: 'APJII, 2024' },
])}

<div class="two-col">
  ${chartCard('hdiChart', 'Human Development Index, 2019–2024', 'BPS Human Development Index (0–100). Source: BPS.')}
  <div class="card">
    <h3>Health &amp; education in brief</h3>
    ${factList(HEALTH_EDUCATION)}
  </div>
</div>

<div class="card">
  <h3>Human Development Index by year</h3>
  ${seriesTable(HDI_SERIES, 'HDI (0–100)', '')}
  ${sourceLine('BPS, 2019–2024. The index combines health, education and living standards.')}
</div>

<div class="callout"><strong>What moved:</strong> the index jumped from 72.91 in 2022 to 74.39 in 2023 — the largest single-year rise in this series — as schooling and incomes recovered after the pandemic.</div>`;
}

// ---------------- regions ----------------
export function regions() {
  const rows = PROVINCES.map(
    (p) => `<tr><td>${escape(p.name)}</td><td>${escape(p.capital)}</td><td class="num">${p.population.toFixed(2)}</td><td class="num">${p.density.toLocaleString('en-US')}</td></tr>`,
  ).join('');
  return `
<p class="kicker">Places</p>
<h1>Regions</h1>
<p class="lede">Indonesia has 38 provinces. Java holds more than half the population on less than 7% of the land — search or sort the ten most populous provinces below.</p>

<div class="card">
  <h3>Ten most populous provinces, 2024</h3>
  <div class="controls">
    <label for="provSearch">Search</label>
    <input type="search" id="provSearch" placeholder="Type a province name…" autocomplete="off">
    <label for="provSort">Sort by</label>
    <select id="provSort">
      <option value="population">Population (largest first)</option>
      <option value="name">Name (A–Z)</option>
      <option value="density">Density (highest first)</option>
    </select>
    <span class="muted small" id="provCount">${PROVINCES.length} provinces shown</span>
  </div>
  <div class="chart-wrap"><canvas id="provChart" height="300" aria-label="Province population chart"></canvas></div>
  <p class="chart-note">Population in millions, mid-2024 BPS projection. The chart follows the table: search or sort and it redraws.</p>
  <div class="table-scroll"><table class="data" id="provTable">
    <thead><tr><th>Province</th><th>Capital</th><th class="num">Population (millions)</th><th class="num">Density (per km²)</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div>
  ${sourceLine('BPS mid-year population projection, 2024. Densities are people per km² of land area.')}
</div>

<div class="card">
  <h3>Java, in one line</h3>
  <p>West, East and Central Java plus Banten, Jakarta and Yogyakarta hold about 152 million people — over half the country — on an island roughly the size of England. That concentration is why national averages are, in practice, Java averages.</p>
</div>`;
}

// ---------------- trade ----------------
export function trade() {
  return `
<p class="kicker">Money</p>
<h1>Trade &amp; money</h1>
<p class="lede">Indonesia exported US$264.70 billion of goods in 2024 and imported US$233.66 billion — a trade surplus of US$31.04 billion, the fifth straight yearly surplus.</p>

${statCards([
  { label: 'Exports, 2024', value: 'US$264.70bn', detail: 'goods', source: 'BPS, 2024' },
  { label: 'Imports, 2024', value: 'US$233.66bn', detail: 'goods', source: 'BPS, 2024' },
  { label: 'Trade balance, 2024', value: 'US$31.04bn', detail: 'surplus', source: 'BPS, 2024' },
  { label: 'Foreign reserves, Dec 2024', value: 'US$155.7bn', detail: 'Bank Indonesia', source: 'BI, Dec 2024' },
])}

<div class="two-col">
  ${chartCard('tradeChart', 'Trade in 2024 (US$ billion)', 'Exports, imports and the resulting surplus. Source: BPS, 2024.', 260)}
  <div class="card">
    <h3>Trade &amp; money in brief</h3>
    ${factList(TRADE_FACTS)}
  </div>
</div>

<div class="card">
  <h3>What Indonesia sells</h3>
  <p>Coal, palm oil, nickel products, textiles and electronics dominate goods exports; China, the United States, Japan and India are the largest buyers. Tourism added 13.90 million foreign arrivals in 2024 (BPS), up from 11.68 million in 2023.</p>
  ${sourceLine('BPS, 2024. Export values are free on board; imports are cost, insurance and freight.')}
</div>`;
}

// ---------------- sources ----------------
export function sources() {
  return `
<p class="kicker">About</p>
<h1>Sources &amp; methods</h1>
<p class="lede">Every figure on this site names its source and year where it appears. This page lists the sources and how the figures were used.</p>

<div class="card">
  <h3>Sources</h3>
  <div class="table-scroll"><table class="data">
    <thead><tr><th>Source</th><th>What it supplied</th><th>Reference</th></tr></thead>
    <tbody>${SOURCES.map((s) => `<tr><td>${escape(s.name)}</td><td>${escape(s.what)}</td><td>${escape(s.url)}</td></tr>`).join('')}</tbody>
  </table></div>
</div>

<div class="card">
  <h3>Methods note</h3>
  <p>${escape(METHOD_NOTE)}</p>
  <p>Figures are shown as published; where a value is rounded for display (for example population density, shown as a whole number), the table keeps one decimal where the source does. No figure on this site is estimated by NusaStat.</p>
</div>

<div class="card">
  <h3>About NusaStat</h3>
  <p>NusaStat is an independent presentation of public statistics about Indonesia, built as an entry for the make.fun "best national statistics site" bounty. It is not affiliated with BPS, the World Bank, Bank Indonesia or APJII. The site is static files only: it makes no network requests, stores nothing, and works offline once loaded.</p>
  <p><a href="#/">← Back to the overview</a></p>
</div>`;
}

export function missing() {
  return `<div class="notfound">
<h1>Page not found</h1>
<p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>
</div>`;
}
