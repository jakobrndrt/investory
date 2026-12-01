// Builds data/daily.json (today's term) and data/term-of-the-day.ics (next 365 days)
// from the term files. Deterministic: the same date always gives the same term.
import vm from 'node:vm';
import { readFile, writeFile } from 'node:fs/promises';

const ROOT = new URL('../', import.meta.url);
const SITE = 'https://jakobrndrt.github.io/investory/';
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of ['glossary.js', 'jargon.js', 'termtags.js', 'termsmore.js', 'termsnew.js', 'termsay.js']) {
  vm.runInContext(await readFile(new URL(f, ROOT), 'utf8'), ctx, { filename: f });
}
const W = ctx.window;
// terms defined inline in app.js
const appSrc = await readFile(new URL('app.js', ROOT), 'utf8');
const a = appSrc.indexOf('var EXTRA = (window.TERMS_EXTRA||[]).concat(');
if (a >= 0) {
  const start = appSrc.indexOf('[', appSrc.indexOf('.concat(', a));
  let depth = 0, i = start, q = null;
  for (; i < appSrc.length; i++) {
    const c = appSrc[i];
    if (q) { if (c === '\\') i++; else if (c === q) q = null; continue; }
    if (c === '"' || c === "'") { q = c; continue; }
    if (c === '[') depth++; else if (c === ']' && --depth === 0) break;
  }
  try { W.INLINE_EXTRA = vm.runInContext(appSrc.slice(start, i + 1), ctx); } catch (e) { console.log('inline terms skipped:', e.message); }
}
const seen = new Set(), terms = [];
const add = (n, d) => { const k = n.toLowerCase(); if (seen.has(k)) return; seen.add(k); terms.push([n, d]); };
(W.GLOSSARY || []).forEach(g => add(g[0], g[1]));
(W.JARGON || []).forEach(j => { if (['accumulating fund', 'expense ratio (ter)'].includes(j[0].toLowerCase())) return; add(j[0], j[4]); });
(W.TERMS_EXTRA || []).concat(W.INLINE_EXTRA || []).forEach(x => add(x[0], x[1]));
const say = W.TERMSAY || {};
const items = terms.filter(t => say[t[0].toLowerCase()]);
const slug = n => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function h(s) { let x = 2166136261; for (const c of s) { x ^= c.charCodeAt(0); x = Math.imul(x, 16777619); } return x >>> 0; }
const order = items.slice().sort((a, b) => h(a[0]) - h(b[0]) || a[0].localeCompare(b[0]));
const day = d => Math.floor(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) / 864e5);
const pick = d => order[day(d) % order.length];
const entry = (d, t) => {
  const s = say[t[0].toLowerCase()];
  return { date: d.toISOString().slice(0, 10), term: t[0], definition: t[1], plain: s[0], metaphor: s[1], field: { label: s[2], text: s[3] }, url: SITE + '#glossary/' + slug(t[0]) };
};
const today = new Date();
await writeFile(new URL('data/daily.json', ROOT), JSON.stringify(entry(today, pick(today)), null, 2) + '\n');

const te = entry(today, pick(today));
await writeFile(new URL('data/daily.txt', ROOT), te.term + ': ' + te.plain + '\n');

const esc = s => s.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
const ymd = d => d.toISOString().slice(0, 10).replace(/-/g, '');
const stamp = '20260101T000000Z';
const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Investory//Term of the day//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Investory: term of the day', 'REFRESH-INTERVAL;VALUE=DURATION:P1D', 'X-PUBLISHED-TTL:P1D'];
for (let i = 0; i < 365; i++) {
  const d = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() + i));
  const e = entry(d, pick(d)), nx = new Date(d.getTime() + 864e5);
  L.push('BEGIN:VEVENT', `UID:${ymd(d)}-${slug(e.term)}@investory`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${ymd(d)}`, `DTEND;VALUE=DATE:${ymd(nx)}`,
    `SUMMARY:${esc('Term of the day: ' + e.term)}`, `DESCRIPTION:${esc(e.plain + '\n\nMetaphor: ' + e.metaphor + '\n\n' + e.url)}`, `URL:${e.url}`, 'TRANSP:TRANSPARENT',
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(e.term)}`, 'TRIGGER:PT8H', 'END:VALARM', 'END:VEVENT');
}
L.push('END:VCALENDAR');
await writeFile(new URL('data/term-of-the-day.ics', ROOT), L.join('\r\n') + '\r\n');
console.log('daily:', entry(today, pick(today)).term, '| terms with explainers:', items.length);
