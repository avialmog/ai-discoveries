// Checks discoveries.js. Run: node check.mjs   (add --links to also open every source)
import { readFileSync } from 'node:fs';
const w = {};
new Function('window', readFileSync(new URL('./discoveries.js', import.meta.url), 'utf8'))(w);
const D = w.DISCOVERIES, bad = [], count = {}, seen = new Set();
const day = /^\d{4}-\d\d-\d\d$/;
if (!day.test(w.LAST_SCAN)) bad.push('LAST_SCAN is not a date');
for (const x of D) {
  count[x.s] = (count[x.s] || 0) + 1;
  if (!/^\d{4}(-\d\d){0,2}$/.test(x.d)) bad.push(`date: ${x.t}`);
  if (x.n && !day.test(x.n)) bad.push(`added date: ${x.t}`);
  if (!['confirmed', 'computer', 'early', 'claimed', 'disputed', 'failed'].includes(x.s)) bad.push(`status: ${x.t}`);
  if (!['solved', 'discovered', 'designed'].includes(x.k)) bad.push(`type: ${x.t}`);
  for (const k of ['f', 't', 'w', 'c', 'a', 'u', 'th', 'wh', 'ch']) if (!x[k]) bad.push(`missing ${k}: ${x.t}`);
  if (!/^https:\/\//.test(x.u)) bad.push(`link: ${x.t}`);
  if (seen.has(x.t)) bad.push(`duplicate: ${x.t}`);
  seen.add(x.t);
}
console.log(D.length, 'entries', count, new Set(D.map(x => x.f)).size, 'fields');
if (process.argv.includes('--links')) {
  let i = 0;
  await Promise.all(Array.from({ length: 8 }, async () => {
    while (i < D.length) {
      const x = D[i++];
      try {
        const r = await fetch(x.u, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(20000) });
        const title = ((await r.text()).match(/<title[^>]*>([^<]*)/i) || [])[1] || '';
        console.log(r.status, '|', x.t.slice(0, 45), '|', r.ok ? title.trim().slice(0, 90) : x.u);
      } catch (e) { console.log('ERR', '|', x.t, '|', x.u, e.name); }
    }
  }));
}
if (bad.length) { console.error('PROBLEMS\n' + bad.join('\n')); process.exit(1); }
console.log('OK');
