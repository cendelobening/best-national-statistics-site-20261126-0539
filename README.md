# NusaStat — Indonesia in Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/cendelobening/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/cendelobening/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

An entry for the [make.fun "best national statistics site" bounty](https://make.fun/c/best-national-statistics-site-20261126-0539).

**NusaStat** is a national statistics site about Indonesia — population, economy, jobs, health, education, regions and trade — built as plain static files under `app/`, with no network requests and no libraries. Every figure is a real published statistic with its source and year shown beside it (BPS, World Bank, Bank Indonesia, APJII).

## The site

- **Overview** (`#/`): headline indicators, population and GDP-growth charts, cards linking to every section.
- **Population** (`#/population`): census counts 2010–2024, age-structure donut, growth.
- **Economy** (`#/economy`): a GDP-growth / inflation switcher, GDP by industry, GDP by expenditure.
- **Jobs & poverty** (`#/employment`): unemployment and poverty trends 2019–2024, labour-market facts.
- **Health & education** (`#/health`): life expectancy, schooling, literacy, Human Development Index.
- **Regions** (`#/regions`): the ten most populous provinces — searchable, sortable table with a chart that follows it.
- **Trade & money** (`#/trade`): exports, imports, surplus, reserves.
- **Sources & methods** (`#/sources`): every source and the methods note.

Charts are drawn with vanilla canvas (see `app/charts.js`); hover any chart for the exact value. Every chart is paired with a table of the same numbers.

## Run it

```sh
node serve.ts        # serves app/ on http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`, unchanged from the kit).

## License

MIT — see [LICENSE](LICENSE).
