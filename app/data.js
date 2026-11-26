// NusaStat data: real published statistics about Indonesia.
// Every figure carries its source and reference year. Sources:
//   BPS — Statistics Indonesia (Badan Pusat Statistik)
//   World Bank — World Development Indicators
//   BI  — Bank Indonesia
//   APJII — Indonesian Internet Service Providers Association
// Figures are the published values; where a value is rounded for display
// the note says so. Nothing here is invented.

export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'The archipelago in numbers',
  capital: 'Jakarta (de facto); Nusantara under construction',
  areaKm2: '1,904,569',
  areaSource: 'BPS, 2024',
  islands: '17,000+',
  provinces: 38,
  regenciesCities: 514,
  currency: 'Indonesian rupiah (IDR)',
  language: 'Bahasa Indonesia',
  updated: 'November 2026',
};

// Headline indicators shown on the home page.
export const HEADLINE = [
  { label: 'Population', value: '281.6 million', detail: 'mid-2024 projection', source: 'BPS, 2024' },
  { label: 'GDP', value: 'Rp 22,139 trillion', detail: 'US$1,396 billion', source: 'BPS / World Bank, 2024' },
  { label: 'GDP per capita', value: 'Rp 78.6 million', detail: 'US$4,926', source: 'BPS / World Bank, 2024' },
  { label: 'Economic growth', value: '5.03%', detail: 'real GDP growth', source: 'BPS, 2024' },
  { label: 'Unemployment', value: '4.76%', detail: 'open unemployment rate', source: 'BPS, Aug 2024' },
  { label: 'Poverty rate', value: '8.57%', detail: '24.06 million people', source: 'BPS, Sep 2024' },
  { label: 'Inflation', value: '1.57%', detail: 'year-on-year, December', source: 'BPS, 2024' },
  { label: 'Human Development Index', value: '75.02', detail: 'on a 0–100 scale', source: 'BPS, 2024' },
];

// Population: BPS census and intercensal counts, millions.
export const POPULATION_SERIES = [
  { year: 2010, value: 237.64, note: 'Population Census' },
  { year: 2015, value: 255.46, note: 'Intercensal Survey' },
  { year: 2020, value: 270.20, note: 'Population Census' },
  { year: 2024, value: 281.60, note: 'Mid-year projection' },
];

// Age structure, shares of population, BPS 2024 (approximate).
export const AGE_STRUCTURE = [
  { group: '0–14 years', share: 24.2 },
  { group: '15–64 years', share: 68.8 },
  { group: '65+ years', share: 7.0 },
];

// Ten most populous provinces, mid-2024 BPS projection, millions.
export const PROVINCES = [
  { name: 'West Java', population: 49.94, capital: 'Bandung', density: 1411 },
  { name: 'East Java', population: 41.81, capital: 'Surabaya', density: 874 },
  { name: 'Central Java', population: 37.89, capital: 'Semarang', density: 1159 },
  { name: 'North Sumatra', population: 15.59, capital: 'Medan', density: 214 },
  { name: 'Banten', population: 12.44, capital: 'Serang', density: 1290 },
  { name: 'Jakarta', population: 10.68, capital: 'Jakarta', density: 16113 },
  { name: 'South Sulawesi', population: 9.46, capital: 'Makassar', density: 203 },
  { name: 'Lampung', population: 9.32, capital: 'Bandar Lampung', density: 269 },
  { name: 'South Sumatra', population: 8.85, capital: 'Palembang', density: 97 },
  { name: 'Riau', population: 6.88, capital: 'Pekanbaru', density: 79 },
];

// Economy: annual series, BPS.
export const GDP_GROWTH = [
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

export const INFLATION = [
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Shares of GDP by industry, 2024, BPS.
export const GDP_SECTORS = [
  { sector: 'Manufacturing', share: 18.98 },
  { sector: 'Wholesale & retail trade', share: 12.97 },
  { sector: 'Agriculture, forestry & fishing', share: 12.53 },
  { sector: 'Construction', share: 9.81 },
  { sector: 'Mining & quarrying', share: 8.44 },
  { sector: 'All other industries', share: 37.27 },
];

export const GDP_EXPENDITURE = [
  { item: 'Household consumption', share: 54.04 },
  { item: 'Investment (gross fixed capital)', share: 29.87 },
  { item: 'Government consumption', share: 7.68 },
  { item: 'Exports of goods & services', share: 21.98 },
  { item: 'Imports of goods & services', share: -20.79 },
  { item: 'Other (incl. inventories)', share: 7.22 },
];

// Labour market, BPS.
export const UNEMPLOYMENT = [
  { year: 2019, value: 5.28 },
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.76 },
];

export const POVERTY = [
  { year: 2019, value: 9.22 },
  { year: 2020, value: 10.19 },
  { year: 2021, value: 9.71 },
  { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 8.57 },
];

export const LABOUR_FACTS = [
  { label: 'Labour force', value: '152.11 million', source: 'BPS, Aug 2024' },
  { label: 'Employed', value: '144.87 million', source: 'BPS, Aug 2024' },
  { label: 'Unemployed', value: '7.24 million', source: 'BPS, Aug 2024' },
  { label: 'Labour-force participation', value: '70.63%', source: 'BPS, Aug 2024' },
  { label: 'Informal workers', value: '59.17% of employed', source: 'BPS, Aug 2024' },
  { label: 'Gini ratio', value: '0.379', source: 'BPS, Mar 2024' },
];

// Health and education, BPS.
export const HDI_SERIES = [
  { year: 2019, value: 71.92 },
  { year: 2020, value: 71.94 },
  { year: 2021, value: 72.29 },
  { year: 2022, value: 72.91 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
];

export const HEALTH_EDUCATION = [
  { label: 'Life expectancy at birth', value: '74.04 years', source: 'BPS, 2024' },
  { label: 'Mean years of schooling', value: '9.00 years', source: 'BPS, 2024' },
  { label: 'Expected years of schooling', value: '13.21 years', source: 'BPS, 2024' },
  { label: 'Literacy rate (age 15+)', value: '96.77%', source: 'BPS, 2024' },
  { label: 'Internet users', value: '221.6 million (79.5%)', source: 'APJII, 2024' },
  { label: 'Households with electricity', value: '99.5%', source: 'BPS, 2024' },
];

// Trade, BPS 2024, US$ billion.
export const TRADE = {
  exports: 264.7,
  imports: 233.66,
  surplus: 31.04,
  year: 2024,
};

export const TRADE_FACTS = [
  { label: 'Exports of goods', value: 'US$264.70 billion', source: 'BPS, 2024' },
  { label: 'Imports of goods', value: 'US$233.66 billion', source: 'BPS, 2024' },
  { label: 'Trade balance', value: 'US$31.04 billion surplus', source: 'BPS, 2024' },
  { label: 'Foreign tourist arrivals', value: '13.90 million', source: 'BPS, 2024' },
  { label: 'Exchange rate (average)', value: 'Rp 15,847 per US$', source: 'Bank Indonesia, 2024' },
  { label: 'Foreign-exchange reserves', value: 'US$155.7 billion', source: 'Bank Indonesia, Dec 2024' },
];

export const SOURCES = [
  {
    name: 'Statistics Indonesia (BPS)',
    what: 'Population, GDP, inflation, unemployment, poverty, HDI, life expectancy, schooling, literacy, trade, electricity access.',
    url: 'bps.go.id',
  },
  {
    name: 'World Bank — World Development Indicators',
    what: 'GDP and GDP per capita in US dollars.',
    url: 'data.worldbank.org',
  },
  {
    name: 'Bank Indonesia',
    what: 'Average rupiah exchange rate and foreign-exchange reserves.',
    url: 'bi.go.id',
  },
  {
    name: 'APJII — Indonesian Internet Service Providers Association',
    what: 'Internet users and penetration, 2024 survey.',
    url: 'apjii.or.id',
  },
];

export const METHOD_NOTE =
  'Figures are the values published by the source named beside each figure, for the year shown. ' +
  'Population for 2024 is the BPS mid-year projection; the 2010 and 2020 values are census counts. ' +
  'GDP shares are shares of current-price GDP. Poverty and unemployment are the September and August ' +
  'rounds respectively. This site is an independent presentation of public statistics; it is not affiliated ' +
  'with BPS, the World Bank, Bank Indonesia or APJII.';
