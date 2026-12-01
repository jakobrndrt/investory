// Refreshes data/market.json from the ECB data portal. Safe by design: a failed
// series keeps its previous value, and a series only replaces the old value if its
// date is the same or newer. Run by .github/workflows/data.yml (Node 20+).
import { readFile, writeFile } from 'node:fs/promises';

const FILE = new URL('../data/market.json', import.meta.url);
const API = 'https://data-api.ecb.europa.eu/service/data/';
const SERIES = {
  dfr: { path: 'FM/B.U2.EUR.4F.KR.DFR.LEV', src: 'ECB' },
  mro: { path: 'FM/B.U2.EUR.4F.KR.MRR_FR.LEV', src: 'ECB' },
  // The old ICP dataset was discontinued on 4 Feb 2026; the ECB replaced it with the HICP dataset.
  hicp: { path: 'HICP/M.U2.N.000000.4D0.ANR', src: 'ECB / Eurostat' },
  euribor6m: { path: 'FM/M.U2.EUR.RT.MM.EURIBOR6MD_.HSTA', src: 'ECB (monthly average)' },
};

function last(csv) {
  const lines = csv.trim().split(/\r?\n/);
  if (lines.length < 2) return null;
  const head = lines[0].split(',');
  const t = head.indexOf('TIME_PERIOD'), v = head.indexOf('OBS_VALUE');
  if (t < 0 || v < 0) return null;
  const cols = lines[lines.length - 1].split(',');
  const value = parseFloat(cols[v]);
  return Number.isFinite(value) ? { asOf: cols[t], value } : null;
}

// ---- history helpers (for the charts) ----
function parseCsv(csv) {
  const lines = csv.trim().split(/\r?\n/);
  const head = lines[0].split(',');
  return lines.slice(1).map(l => { const c = l.split(','); const o = {}; head.forEach((h, i) => (o[h] = c[i])); return o; });
}
function downsample(pts, max = 60) {
  if (pts.length <= max) return pts;
  const out = [], step = (pts.length - 1) / (max - 1);
  for (let i = 0; i < max; i++) out.push(pts[Math.round(i * step)]);
  return out;
}
async function ecbHistory(path, start) {
  const r = await fetch(`${API}${path}?startPeriod=${start}&format=csvdata`, { headers: { accept: 'text/csv' } });
  if (!r.ok) throw new Error('history HTTP ' + r.status);
  const rows = parseCsv(await r.text()).filter(o => o.TIME_PERIOD && Number.isFinite(parseFloat(o.OBS_VALUE)));
  return downsample(rows.map(o => [o.TIME_PERIOD, parseFloat(o.OBS_VALUE)]));
}
// S&P 500 daily closes. Tries FRED (no key), then Yahoo. Returns level, YTD %, distance from the year's high and a YTD series.
async function closes() {
  const y = new Date().getUTCFullYear();
  try {
    const r = await fetch(`https://fred.stlouisfed.org/graph/fredgraph.csv?id=SP500&cosd=${y - 1}-12-15`);
    if (!r.ok) throw new Error('FRED HTTP ' + r.status);
    const rows = parseCsv(await r.text()).map(o => [o.observation_date || o.DATE, parseFloat(o.SP500)]).filter(o => o[0] && Number.isFinite(o[1]));
    if (rows.length > 5) return { rows, src: 'FRED (S&P Dow Jones Indices)', url: 'https://fred.stlouisfed.org/series/SP500' };
    throw new Error('FRED: too few rows');
  } catch (e) { console.log('spx FRED failed:', e.message); }
  const r = await fetch('https://query1.finance.yahoo.com/v8/finance/chart/%5EGSPC?range=ytd&interval=1d', { headers: { 'user-agent': 'Mozilla/5.0 (compatible; investory-bot)' } });
  if (!r.ok) throw new Error('Yahoo HTTP ' + r.status);
  const j = (await r.json()).chart.result[0];
  const rows = j.timestamp.map((t, i) => [new Date(t * 1000).toISOString().slice(0, 10), j.indicators.quote[0].close[i]]).filter(o => Number.isFinite(o[1]));
  return { rows, src: 'Yahoo Finance', url: 'https://finance.yahoo.com/quote/%5EGSPC/' };
}
async function spxData() {
  const y = new Date().getUTCFullYear();
  const { rows, src, url } = await closes();
  const prior = rows.filter(o => o[0] < `${y}-01-01`);
  const cur = rows.filter(o => o[0] >= `${y}-01-01`);
  if (!cur.length) throw new Error('no rows this year');
  const base = (prior[prior.length - 1] || cur[0])[1];
  const vals = cur.map(o => o[1]), last = vals[vals.length - 1], high = Math.max(...vals);
  return { value: +last.toFixed(2), ytd: +(((last / base) - 1) * 100).toFixed(2), fromHigh: +(((last / high) - 1) * 100).toFixed(2), asOf: cur[cur.length - 1][0], src, url,
    series: downsample(cur.map(o => [o[0], +(((o[1] / base) - 1) * 100).toFixed(2)])) };
}

const data = JSON.parse(await readFile(FILE, 'utf8'));
let changed = false;
for (const [k, s] of Object.entries(SERIES)) {
  try {
    let o;
    if (!o) {
    const r = await fetch(`${API}${s.path}?lastNObservations=1&format=csvdata`, { headers: { accept: 'text/csv' } });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    o = last(await r.text());
    }
    if (!o) throw new Error('no observation');
    const cur = data.items[k];
    if (cur && o.asOf < cur.asOf) { console.log(k, 'skipped: older than stored', o.asOf, '<', cur.asOf); continue; }
    if (!cur || cur.value !== o.value || cur.asOf !== o.asOf) {
      data.items[k] = { ...cur, value: o.value, asOf: o.asOf, src: o.src || s.src, ...(k === 'hicp' ? { note: 'HICP annual rate' } : k === 'euribor6m' ? { note: 'Monthly average (ECB)' } : {}) };
      changed = true;
      console.log(k, 'updated', o);
    }
  } catch (e) {
    console.log(k, 'kept previous value:', e.message);
  }
}
data.series = data.series || {};
const y0 = new Date().getUTCFullYear();
for (const [k, path, start] of [['dfr', SERIES.dfr.path, `${y0 - 1}-12-01`], ['mro', SERIES.mro.path, `${y0 - 1}-12-01`], ['euribor6m', SERIES.euribor6m.path, `${y0 - 1}-12`], ['hicp', SERIES.hicp.path, `${y0 - 1}-12`]]) {
  try {
    const h = await ecbHistory(path, start);
    if (h.length >= 2 && JSON.stringify(h) !== JSON.stringify(data.series[k])) { data.series[k] = h; changed = true; console.log(k, 'history', h.length, 'points'); }
  } catch (e) { console.log(k, 'history kept:', e.message); }
}
try {
  const o = await spxData();
  const cur = data.items.spx;
  if (!cur || o.asOf >= cur.asOf) {
    data.items.spx = { label: 'S&P 500', value: o.value, unit: '', ytd: o.ytd, fromHigh: o.fromHigh, asOf: o.asOf, src: o.src, url: o.url, note: 'Large US companies, price index (dividends not included)' };
    data.series.spx = o.series; changed = true; console.log('spx updated', o.value, o.ytd + '% YTD,', o.fromHigh + '% from high');
  }
} catch (e) { console.log('spx kept previous value:', e.message); }
if (changed) {
  data.updated = new Date().toISOString().slice(0, 10);
  await writeFile(FILE, JSON.stringify(data, null, 2) + '\n');
}
