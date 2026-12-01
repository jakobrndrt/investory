// Refreshes data/market.json from the ECB data portal. Safe by design: a failed
// series keeps its previous value, and a series only replaces the old value if its
// date is the same or newer. Run by .github/workflows/data.yml (Node 20+).
import { readFile, writeFile } from 'node:fs/promises';

const FILE = new URL('../data/market.json', import.meta.url);
const API = 'https://data-api.ecb.europa.eu/service/data/';
const SERIES = {
  dfr: { path: 'FM/B.U2.EUR.4F.KR.DFR.LEV', src: 'ECB' },
  mro: { path: 'FM/B.U2.EUR.4F.KR.MRR_FR.LEV', src: 'ECB' },
  hicp: { path: 'ICP/M.U2.N.000000.4.ANR', src: 'ECB / Eurostat' },
  euribor3m: { path: 'FM/M.U2.EUR.RT.MM.EURIBOR3MD_.HSTA', src: 'ECB (monthly average)' },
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

const data = JSON.parse(await readFile(FILE, 'utf8'));
let changed = false;
for (const [k, s] of Object.entries(SERIES)) {
  try {
    const r = await fetch(`${API}${s.path}?lastNObservations=1&format=csvdata`, { headers: { accept: 'text/csv' } });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const o = last(await r.text());
    if (!o) throw new Error('no observation');
    const cur = data.items[k];
    if (cur && o.asOf < cur.asOf) { console.log(k, 'skipped: older than stored', o.asOf, '<', cur.asOf); continue; }
    if (!cur || cur.value !== o.value || cur.asOf !== o.asOf) {
      data.items[k] = { ...cur, value: o.value, asOf: o.asOf, src: s.src };
      changed = true;
      console.log(k, 'updated', o);
    }
  } catch (e) {
    console.log(k, 'kept previous value:', e.message);
  }
}
if (changed) {
  data.updated = new Date().toISOString().slice(0, 10);
  await writeFile(FILE, JSON.stringify(data, null, 2) + '\n');
}
