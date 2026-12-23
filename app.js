{
const T = window.TRIP, P = T.places;
const K = { hotel: '#e8962a', sight: '#2a8fc4', market: '#d6457c', stop: '#6b6bd6', area: '#9a73d0' };
const CITIES = [['Frankfurt', 8.682, 50.11], ['Nuremberg', 11.0775, 49.4539], ['Prague', 14.4213, 50.0875], ['Český Krumlov', 14.3175, 48.8127], ['Vienna', 16.3731, 48.2085], ['Brno', 16.6068, 49.1951, 'alt']];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pd = s => { const [a, b, c] = s.split('-').map(Number); return new Date(a, b - 1, c); };
// language: 'en' or 'zh' (Mandarin). Text strings are looked up in window.ZH (trip text) and window.ZH_UI (interface).
const ZHM = window.ZH || {}, ZU = window.ZH_UI || {};
let LANG = 'en'; try { LANG = localStorage.getItem('lang') === 'zh' ? 'zh' : 'en'; } catch (e) {}
const zh = () => LANG === 'zh';
const zt = s => s.replace(/(\d{1,2}(?::\d{2})?)\s?AM/g, '上午$1').replace(/(\d{1,2}(?::\d{2})?)\s?PM/g, '下午$1');
const tr = s => zh() ? zt(ZHM[s] || s) : s;
const U = s => zh() ? (ZU[s] || s) : s;
const fmt = s => pd(s).toLocaleDateString(zh() ? 'zh-CN' : 'en-US', { weekday: 'short', month: 'short', day: 'numeric' });
const dtab = s => { const d = pd(s); return zh() ? (d.getMonth() + 1) + '月' + d.getDate() + '日' : fmt(s).split(', ')[1]; };
const today = new Date(); today.setHours(0, 0, 0, 0);
const DAYS = T.days;
const IC = {
  car: '<path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><path d="M3 12h18"/><circle cx="7.5" cy="17" r="1.6"/><circle cx="16.5" cy="17" r="1.6"/>',
  walk: '<circle cx="13" cy="4.5" r="1.6"/><path d="M8 21l2.5-6.5L8 12l2.5-4 3 2 3 1M10.5 14.5L13 16l1 5M9.5 9L7 12"/>',
  train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8.5 21L10 17M15.5 21L14 17"/><circle cx="9" cy="14" r=".6"/><circle cx="15" cy="14" r=".6"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4M9 2h6"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c1 1 1 2 1 3h6c0-1 0-2 1-3A6 6 0 0 0 12 3z"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  snow: '<path d="M12 2v20M4.5 7l15 10M4.5 17l15-10"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  partly: '<path d="M12 3v1.5M4.9 5.9l1 1M3 12h1.5M19.1 5.9l-1 1"/><path d="M7.5 12a4.5 4.5 0 0 1 8.7-1.5"/><path d="M8 20h9a3.5 3.5 0 0 0 .3-7 5 5 0 0 0-9.3 1A3 3 0 0 0 8 20z"/>',
  cloud: '<path d="M7 19h10a4 4 0 0 0 .4-8 6 6 0 0 0-11.3 1.5A3.5 3.5 0 0 0 7 19z"/>',
  rain: '<path d="M7 15h10a4 4 0 0 0 .4-8 6 6 0 0 0-11.3 1.5A3.3 3.3 0 0 0 7 15z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/>',
  fog: '<path d="M4 8h16M3 12h18M5 16h14M8 20h8"/>',
  bolt: '<path d="M7 15h10a4 4 0 0 0 .4-8 6 6 0 0 0-11.3 1.5A3.3 3.3 0 0 0 7 15z"/><path d="M12 14l-2 4h3l-1 4"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'
};
const ic = n => '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + '</svg>';
// "9:00 AM", "~11:30 AM", "12:45–2 PM", "11 AM–1 PM" -> minutes since midnight of the start (null if no clock time)
const parseT = s => { const a = [...String(s).replace('~', '').matchAll(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?/gi)]; if (!a.length) return null; const mer = (a[0][3] || a[a.length - 1][3] || '').toUpperCase(); if (!mer) return null; return ((+a[0][1]) % 12 + (mer === 'PM' ? 12 : 0)) * 60 + (+a[0][2] || 0); };
const slotMins = it => { let prev = -1, off = 0; return it.map(r => { const m = parseT(r[0]); if (m == null) return null; let v = m + off; if (v < prev) { off += 1440; v = m + off; } prev = v; return v; }); };
// stop numbers: order of first appearance in the day's timeline
const stopNums = x => { const o = {}; let n = 0; x.it.forEach(r => { if (r[2] && !(r[2] in o)) o[r[2]] = ++n; }); (x.pins || []).forEach(id => { if (!(id in o)) o[id] = ++n; }); return o; };
const narrowQ = matchMedia('(max-width:860px)');
const todayIdx = DAYS.findIndex(x => pd(x.d).getTime() === today.getTime());
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ll = p => typeof p === 'string' ? P[p].ll : p;
// Alternate plans: a day can list alts; PLAN[i] is the chosen alt index (-1 = main plan).
const PLAN = {};
const D = i => { const x = DAYS[i], k = PLAN[i]; if (!x || !x.alts || k == null || k < 0) return x; return Object.assign({}, x, x.alts[k]); };

// header countdown
function countdown() {
  const s = pd(T.start), e = pd(T.end), n = Math.round((s - today) / 864e5);
  const cd = document.getElementById('cd'), cl = document.getElementById('cdl');
  if (today < s) { cd.textContent = zh() ? n + '天' : n + (n === 1 ? ' day' : ' days'); cl.textContent = U('until we leave'); }
  else if (today > e) { cd.textContent = U('Home'); cl.textContent = U('Trip complete'); }
  else { cd.textContent = zh() ? '第' + todayIdx + '天' : 'Day ' + todayIdx; cl.textContent = U('Today: ') + tr(DAYS[todayIdx].c); }
}

// panel
const daysEl = document.getElementById('days'), dayEl = document.getElementById('day');
function tabs() {
  daysEl.innerHTML = '<button type="button" data-i="-1">' + U('Overview') + '<small>' + U('All days') + '</small></button>' +
    DAYS.map((x, i) => '<button type="button" data-i="' + i + '"' + (i === todayIdx ? ' class="today"' : '') + '>' +
      esc(dtab(x.d)) + '<small>' + esc(i === 0 ? U('Depart') : tr(x.c.split(' → ')[0])) + '</small></button>').join('');
}
tabs();
function applyStatic() {
  document.documentElement.lang = zh() ? 'zh-Hans' : 'en';
  document.title = U('Central Europe winter trip');
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = U(el.dataset.t); });
  const lb = document.getElementById('lang'); if (lb) lb.textContent = zh() ? 'English' : '中文';
  const ex = document.getElementById('ex'); if (ex) ex.querySelector('span').textContent = U(document.body.classList.contains('mx') ? 'Smaller' : 'Bigger');
}
function setLang(l) {
  LANG = l; try { localStorage.setItem('lang', l); } catch (e) {}
  applyStatic(); countdown(); tabs(); select(cur, false); window.CITYLABELS && window.CITYLABELS();
}
document.getElementById('lang').addEventListener('click', () => setLang(zh() ? 'en' : 'zh'));
countdown(); applyStatic();

function overview() {
  const legs = [['Dec 16–17', 'f', 'Fly San Diego → Frankfurt', 100], ['Dec 17–19', '', 'Frankfurt · 2 nights', 50], ['Dec 19', 'v', 'Van · 531 km via Nuremberg', 66],
    ['Dec 19–22', '', 'Prague · 3 nights', 70], ['Dec 22', 'v', 'Van · 383 km via Český Krumlov', 72], ['Dec 22–26', '', 'Vienna · 4 nights', 90], ['Dec 26', 'f', 'Fly home / on to Beijing', 100]].map(l => [U(l[0]), l[1], U(l[2]), l[3]]);
  return '<div class="dh hi"><img class="cn" src="img/c06.svg" alt="" width="96" height="57"><div><h2>' + U('The whole route') + '</h2><p>' + U('10 days, 3 cities, 2 van rides, 9 nights') + '</p></div></div><div class="legs">' +
    legs.map(l => '<div class="leg"><span>' + l[0] + '</span><div class="b ' + l[1] + '" style="width:' + l[3] + '%">' + esc(l[2]) + '</div></div>').join('') +
    '</div><p class="note">' + U('Pins are approximate. Restaurant links open Google Maps. Map © OpenStreetMap contributors, OpenFreeMap; terrain from Mapzen/AWS Terrain Tiles.') + '</p>';
}
const POSE = [['02', 'Have a smooth flight!'], ['03', 'Welcome to Frankfurt!'], ['04', 'Great art day!'], ['05', 'Prague, here we come!'], ['09', 'Old Town magic!'], ['10', 'Castle day done!'], ['11', 'Hello, Vienna!'], ['14', 'Palace day done!'], ['16', 'Merry Christmas Eve!'], ['17', 'Merry Christmas!'], ['18', 'Safe flight home!']];
const dur = m => zh() ? (m >= 60 ? Math.floor(m / 60) + '小时' + (m % 60 ? (m % 60) + '分钟' : '') : m + '分钟') : (m >= 60 ? Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : '') : m + ' min');
const pn = id => tr(P[id].n);
function dayHTML(i) {
  const x = D(i);
  const S = window.SEGS || {};
  const TR = window.TRIP.transit || {}, HT = window.TRIP.howto || {}, cities = new Set();
  let prev = x.pins[0], ride = 0, walk = 0;
  const NUM = stopNums(x), seenNum = new Set();
  const seenSafe = new Set();
  const lastP = x.it.reduce((a, r, k) => r[2] ? k : a, -1);
  const it = x.it.map((r, ri) => {
    let seg = '';
    if (r[2]) { const key = prev + '-' + r[2], g = S[key]; if (g) { seg = key; if (TR[key]) cities.add(TR[key].c); if (g.m === 'w') walk += g.min; else ride += g.min; } prev = r[2]; }
    const g = seg && S[seg], hop = g ? '<span class="hop">' + ic(g.m === 'w' ? 'walk' : 'car') + (zh() ? (g.m === 'w' ? '步行' : '乘车') + dur(g.min) + ' · ' + g.km + '公里 · 从' + esc(pn(seg.split('-')[0])) + '出发' : (g.m === 'w' ? 'Walk ' : 'Ride ') + dur(g.min) + ' · ' + g.km + ' km from ' + esc(P[seg.split('-')[0]].n)) + '</span>' + (TR[seg] ? '<details class="pt"><summary>' + ic('train') + U('Transit option') + '</summary><p>' + esc(tr(TR[seg].t)) + '</p></details>' : '') : '';
    const sf = r[2] && P[r[2]].safe && !seenSafe.has(r[2]) && (P[r[2]].k !== 'hotel' || ri === lastP) ? (seenSafe.add(r[2]), '<span class="hop sf">' + ic('shield') + esc(tr(P[r[2]].safe)) + '</span>') : '';
    const first = r[2] && !seenNum.has(r[2]); if (r[2]) seenNum.add(r[2]);
    const mp = r[2] ? '<a class="mp" href="https://www.google.com/maps/search/?api=1&query=' + P[r[2]].ll[1] + ',' + P[r[2]].ll[0] + '" target="_blank" rel="noopener" aria-label="' + esc(zh() ? '在地图中打开' + pn(r[2]) : 'Open ' + P[r[2]].n + ' in Maps') + '">' + ic('pin') + '</a>' : '';
    return '<li' + (r[2] ? ' data-p="' + r[2] + '"' + (seg ? ' data-s="' + seg + '"' : '') + ' style="--k:' + K[P[r[2]].k] + '"' : '') + '>' + (r[2] ? '<span class="num" aria-hidden="true">' + NUM[r[2]] + '</span>' : '') + mp + '<span class="t">' + esc(tr(r[0])) + '</span>' + (/^Bedtime|^Sleep on/.test(r[1]) ? '<img class="cn sm" src="img/c21.svg" alt="" height="20"> ' : '') + esc(tr(r[1])) + hop + sf + '</li>';
  }).join('');
  const TF = window.TRIP.taxfree || {};
  const tf = Object.keys(TF).filter(c => cities.has(c) || String(x.c).includes(c)).map(c => '<details class="eat"><summary>' + ic('bulb') + (zh() ? esc(tr(c)) + '退税门槛' : 'Tax-free minimum in ' + esc(c)) + '</summary><p class="pth">' + esc(tr(TF[c])) + '</p></details>').join('');
  const pt = [...cities].filter(c => HT[c]).map(c => '<details class="eat"><summary>' + ic('train') + (zh() ? esc(tr(c)) + '公共交通' : 'Public transport in ' + esc(c)) + '</summary><p class="pth">' + esc(tr(HT[c])) + '</p></details>').join('');
  const eat = (x.eat || []).map(e => '<details class="eat"><summary>' + esc(tr(e[0])) + '</summary><ul>' + e[1].map(p =>
    '<li><a href="' + esc(p[2]) + '" target="_blank" rel="noopener">' + esc(tr(p[0])) + '</a>' + (p[1] ? ' <span>· ' + esc(tr(p[1])) + '</span>' : '') + '</li>').join('') + '</ul></details>').join('');
  const safe = x.safe ? '<details class="eat"' + (i === 0 || x.c.includes(' → ') ? ' open' : '') + '><summary>' + ic('shield') + U('Safety today') + '</summary><ul>' + x.safe.map(t => '<li>' + esc(tr(t)) + '</li>').join('') + '</ul></details>' : '';
  const clk = t => { const m = t.match(/(\d+):(\d+) (AM|PM)/); return (m[1] % 12 + (m[3] === 'PM' ? 12 : 0)) * 60 + +m[2]; };
  const span = x.go ? clk(x.go[1]) - clk(x.go[0]) : 0;
  const move = ride + walk ? dur(ride + walk) + U(' moving') + (ride && walk ? ' (' + ic('car') + dur(ride) + ' ' + ic('walk') + dur(walk) + ')' : '') : '';
  const est = (span || move ? '<p class="est">' + (span ? '<span>' + ic('clock') + esc(tr(x.go[0])) + ' – ' + esc(tr(x.go[1])) + ' · ' + dur(Math.round(span / 15) * 15) + U(' out') + '</span>' : '') + (move ? '<span>' + ic('timer') + move + '</span>' : '') + '</p>' : '') +
    (x.tip ? '<details class="tip"><summary>' + ic('bulb') + '<span class="tx">' + esc(tr(x.tip)) + '</span></summary></details>' : '');
  const opts = DAYS[i].alts ? [[-1, DAYS[i].mainLabel || 'Main', DAYS[i].mainNote]].concat(DAYS[i].alts.map((a, k) => [k, a.label, a.note])) : [], pk = PLAN[i] == null ? -1 : PLAN[i];
  const sw = DAYS[i].alts ? '<div class="plans" role="group" aria-label="Plan for this day">' + opts.map(([k, l, n]) =>
      '<button type="button" data-alt="' + k + '" aria-pressed="' + (pk === k) + '">' + esc(tr(l)) + '</button>').join('') + '</div>' + ((opts.find(o => o[0] === pk) || [])[2] ? '<p class="pn">' + esc(tr(opts.find(o => o[0] === pk)[2])) + '</p>' : '') : '';
  return '<div class="dh"><div class="dr"><span class="t">' + esc(fmt(x.d)) + (i === todayIdx ? U(' · today') : '') + '</span>' +
    '<div class="nav"><button type="button" id="pv" aria-label="' + U('Previous day') + '">‹</button><button type="button" id="nx" aria-label="' + U('Next day') + '">›</button></div></div><div><h2>' + esc(tr(x.t)) + '</h2><p>' + esc(tr(x.c)) + '</p>' + sw + est + '<div id="wx">' + wxHTML(i) + '</div></div></div><ol class="tl">' + it + '</ol>' + (POSE[i] ? '<div class="dayend"><img src="img/c' + POSE[i][0] + '.svg" alt="" loading="lazy"><span>' + U(POSE[i][1]) + '</span></div>' : '') + eat + safe + pt;
}
// live weather (Open-Meteo, no key). Refreshes every 30 min and when the tab comes back.
let WX = null, WXT = 0, WXERR = false;
const WMO = c => c === 0 ? ['sun', 'Clear'] : c === 1 ? ['sun', 'Mostly clear'] : c === 2 ? ['partly', 'Partly cloudy'] : c === 3 ? ['cloud', 'Overcast'] :
  c <= 48 ? ['fog', 'Fog'] : c <= 57 ? ['rain', 'Drizzle'] : c <= 67 ? ['rain', 'Rain'] : c <= 77 ? ['snow', 'Snow'] : c <= 82 ? ['rain', 'Showers'] : c <= 86 ? ['snow', 'Snow showers'] : ['bolt', 'Thunderstorms'];
const F = c => Math.round(c * 9 / 5 + 32), R = Math.round;
function wxHTML(i) {
  const x = D(i);
  if (i === 0) return '';
  const cs = x.c.split(' → ').map(n => CITIES.find(c => c[0] === n)).filter(Boolean);
  if (!cs.length) return '';
  if (!WX) return '<p class="wxl"><img src="img/c15.svg" alt="">' + U(WXERR ? 'Weather is unavailable right now.' : 'Loading the forecast…') + '</p>';
  const rows = cs.map(c => {
    const w = WX[c[0]], d = w && w.d[x.d];
    if (!d) return '<span class="chip">' + esc(tr(c[0])) + U(': forecast not out yet') + '</span>';
    const [wi, tx] = WMO(d.c), now = i === todayIdx && w.now ? U(' · now ') + F(w.now.temperature_2m) + '°F' : '';
    return '<span class="chip" title="' + esc(U(tx)) + '">' + ic(wi) + '<span><b>' + esc(tr(c[0])) + '</b> ' + F(d.hi) + '°/' + F(d.lo) + '°F <small>' + R(d.hi) + '°/' + R(d.lo) + '°C</small>' +
      (d.p != null ? ' ' + ic('drop') + d.p + '%' : '') + (d.s > 0 ? ' ' + ic('snow') + (Math.round(d.s * 10) / 10) + ' cm' : '') + now + '</span></span>';
  }).join('');
  return '<div class="wxr" role="list">' + rows + '</div><p class="wxs">' + U('Live forecast from ') + '<a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>' + U(', updated ') +
    new Date(WXT).toLocaleTimeString(zh() ? 'zh-CN' : 'en-US', { hour: 'numeric', minute: '2-digit' }) + '</p>';
}
function paintWx() { const el = document.getElementById('wx'); if (el && cur >= 0) el.innerHTML = wxHTML(cur); }
function loadWx() {
  const q = 'latitude=' + CITIES.map(c => c[2]).join(',') + '&longitude=' + CITIES.map(c => c[1]).join(',') +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,snowfall_sum&current=temperature_2m,weather_code&timezone=auto&forecast_days=16&past_days=3';
  fetch('https://api.open-meteo.com/v1/forecast?' + q).then(r => { if (!r.ok) throw r.status; return r.json(); }).then(a => {
    const o = {};
    [].concat(a).forEach((r, j) => {
      const D = r.daily, d = {};
      D.time.forEach((t, k) => { d[t] = { c: D.weather_code[k], hi: D.temperature_2m_max[k], lo: D.temperature_2m_min[k], p: D.precipitation_probability_max[k], s: D.snowfall_sum[k] }; });
      o[CITIES[j][0]] = { d, now: r.current };
    });
    WX = o; WXT = Date.now(); WXERR = false; paintWx();
  }).catch(() => { WXERR = !WX; paintWx(); });
}
loadWx();
setInterval(loadWx, 30 * 6e4);
document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - WXT > 15 * 6e4) loadWx(); });

let cur = -2, curMins = null;
// today only: dim finished slots, mark the current one NOW and the one after NEXT
function tick() {
  const lis = dayEl.querySelectorAll('ol.tl > li');
  lis.forEach(l => { l.classList.remove('past', 'now', 'next'); const c = l.querySelector('.nowc'); c && c.remove(); });
  if (cur < 0 || cur !== todayIdx || !curMins) return null;
  const d = new Date(), n = d.getHours() * 60 + d.getMinutes();
  let a = -1, b = -1;
  curMins.forEach((m, k) => { if (m == null) return; if (m <= n) a = k; else if (b < 0) b = k; });
  lis.forEach((l, k) => { if (a >= 0 && k < a) l.classList.add('past'); });
  if (a >= 0 && lis[a]) { lis[a].classList.add('now'); lis[a].insertAdjacentHTML('beforeend', '<img class="nowc" src="img/c12.svg" alt="">'); }
  if (b >= 0 && lis[b]) lis[b].classList.add('next');
  return lis[a >= 0 ? a : b] || null;
}
setInterval(tick, 6e4);
document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
// center the chosen day button in the scrolling tab strip (horizontal only, so the page itself does not jump)
function centerTab(i) {
  const b = daysEl.querySelector('[data-i="' + i + '"]'); if (!b) return;
  const go = () => daysEl.scrollTo({ left: Math.max(0, b.offsetLeft - (daysEl.clientWidth - b.offsetWidth) / 2), behavior: 'auto' });
  go(); requestAnimationFrame(go);
}
window.addEventListener('load', () => centerTab(cur));
function select(i, fly = true) {
  cur = i;
  for (const b of daysEl.children) b.setAttribute('aria-pressed', String(+b.dataset.i === i));
  centerTab(i);
  dayEl.innerHTML = i < 0 ? overview() : dayHTML(i);
  curMins = i < 0 ? null : slotMins(D(i).it); tick();
  if (fly && narrowQ.matches) dayEl.scrollIntoView({ block: 'start', behavior: 'auto' });
  wire(i);
  try { history.replaceState(null, '', i < 0 ? '#overview' : '#day-' + i); } catch (e) {}
  if (window.MAPSHOW) window.MAPSHOW(i, fly);
}
function wire(i) {
  const pv = document.getElementById('pv'), nx = document.getElementById('nx');
  pv && pv.addEventListener('click', () => go(i - 1)); nx && nx.addEventListener('click', () => go(i + 1));
}
function go(i) { select(Math.max(-1, Math.min(DAYS.length - 1, i))); }
daysEl.addEventListener('click', e => { const b = e.target.closest('button'); b && select(+b.dataset.i); });
document.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); });
dayEl.addEventListener('click', e => {
  const pb = e.target.closest('button[data-alt]');
  if (pb) { PLAN[cur] = +pb.dataset.alt; dayEl.innerHTML = dayHTML(cur); curMins = slotMins(D(cur).it); tick(); wire(cur); if (window.MAPSHOW) window.MAPSHOW(cur, true); return; }
  if (e.target.closest('a,summary')) return;
  const li = e.target.closest('li[data-p]'); if (!li) return;
  dayEl.querySelectorAll('li.on').forEach(n => n.classList.remove('on')); li.classList.add('on');
  if (li.dataset.s && window.SHOWSEG) window.SHOWSEG(li.dataset.s); else if (window.FOCUSPIN) { window.SHOWSEG && window.SHOWSEG(null); window.FOCUSPIN(li.dataset.p); }
});
const h = location.hash.match(/^#day-(\d+)$/);
select(todayIdx >= 0 ? todayIdx : h ? Math.min(DAYS.length - 1, +h[1]) : -1, false);
if (todayIdx >= 0) setTimeout(() => { const l = tick(); l && l.scrollIntoView({ block: 'start' }); }, 400);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

// map
function arc(a, b, n = 64) {
  const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const c = [m[0] - (b[1] - a[1]) * .25, m[1] + (b[0] - a[0]) * .25 + d * .15];
  const out = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; out.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]); }
  return out;
}
function legGeo(id) { const L = T.legs[id], pts = L.path.map(ll); if (L.k === 'flight') return arc(pts[0], pts[1]); return (window.ROUTES && window.ROUTES[id]) || pts; }

try {
  const map = new maplibregl.Map({
    container: 'map', style: 'https://tiles.openfreemap.org/styles/liberty',
    center: [12.6, 49.3], zoom: 5.6, pitch: 45, bearing: -10, maxPitch: 75, attributionControl: { compact: true }
  });
  map.addControl(new maplibregl.NavigationControl({ visualizePitch: true, showZoom: !narrowQ.matches }), 'top-right');
  map.addControl(new maplibregl.GeolocateControl({ positionOptions: { enableHighAccuracy: true }, trackUserLocation: true, showUserLocation: true }), 'top-right');
  let threeD = true;
  const legIds = Object.keys(T.legs);

  map.on('load', () => {
    map.addSource('dem', { type: 'raster-dem', tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'], encoding: 'terrarium', tileSize: 256, maxzoom: 14 });
    const firstSym = map.getStyle().layers.find(l => l.type === 'symbol');
    map.addLayer({ id: 'hills', type: 'hillshade', source: 'dem', paint: { 'hillshade-exaggeration': .35, 'hillshade-shadow-color': '#0f3b2e' } }, firstSym && firstSym.id);
    map.setTerrain({ source: 'dem', exaggeration: 1.4 });
    map.addSource('legs', { type: 'geojson', data: { type: 'FeatureCollection', features: legIds.map(id => ({ type: 'Feature', properties: { id, k: T.legs[id].k, alt: !!T.legs[id].alt }, geometry: { type: 'LineString', coordinates: legGeo(id) } })) } });
    map.addLayer({ id: 'legs-casing', type: 'line', source: 'legs', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#fff', 'line-width': 7, 'line-opacity': .8 } });
    map.addLayer({ id: 'legs', type: 'line', source: 'legs', filter: ['==', ['get', 'k'], 'van'], layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': '#e0558a', 'line-width': ['interpolate', ['linear'], ['zoom'], 5, 3, 12, 6] } });
    map.addLayer({ id: 'legs-f', type: 'line', source: 'legs', filter: ['==', ['get', 'k'], 'flight'], layout: { 'line-cap': 'round' },
      paint: { 'line-color': '#7a6fd6', 'line-width': 3, 'line-dasharray': [2, 1.5] } });
    map.addSource('seg', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
    map.addLayer({ id: 'seg-casing', type: 'line', source: 'seg', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#fff', 'line-width': 9 } });
    map.addLayer({ id: 'seg-d', type: 'line', source: 'seg', filter: ['==', ['get', 'm'], 'd'], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#e07a00', 'line-width': 5 } });
    map.addLayer({ id: 'seg-w', type: 'line', source: 'seg', filter: ['==', ['get', 'm'], 'w'], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#0a8f6a', 'line-width': 5, 'line-dasharray': [0.1, 1.8] } });
    cities.forEach(c => c.addTo(map));
    show(cur, false);
  });

  const mkEl = (cls, html) => { const e = document.createElement('button'); e.type = 'button'; e.className = 'pin ' + cls; e.innerHTML = html; return e; };
  const cities = CITIES.filter(c => !c[3]).map(([n, lo, la]) => new maplibregl.Marker({ element: mkEl('city', esc(tr(n))), anchor: 'bottom' }).setLngLat([lo, la]));
  window.CITYLABELS = () => CITIES.filter(c => !c[3]).forEach((c, k) => { cities[k].getElement().textContent = tr(c[0]); });
  let pins = [], here = null, flyers = [];

  function show(i, fly) {
    pins.forEach(p => p.remove()); pins = []; flyers.forEach(p => p.remove()); flyers = [];
    if (here) { here.remove(); here = null; }
    const x = i < 0 ? null : D(i);
    const active = x ? x.legs || [] : legIds.filter(k => !T.legs[k].alt);
    if (map.getLayer('legs')) {
      const op = ['case', ['in', ['get', 'id'], ['literal', active]], 1, ['get', 'alt'], 0, .25];
      map.setPaintProperty('legs', 'line-opacity', op); map.setPaintProperty('legs-f', 'line-opacity', op); map.setPaintProperty('legs-casing', 'line-opacity', ['*', op, .8]);
    }
    const NUMS = x ? stopNums(x) : {};
    active.filter(k => T.legs[k].k === 'flight').forEach(k => {
      const g = legGeo(k), el = document.createElement('div'); el.className = 'fly'; el.innerHTML = '<img src="img/c01.svg" alt="" style="width:100%;display:block">';
      flyers.push(new maplibregl.Marker({ element: el, anchor: 'center' }).setLngLat(g[Math.floor(g.length / 2)]).addTo(map));
    });
    (x ? x.pins : []).forEach(id => {
      const p = P[id], el = mkEl('', '<span class="n" style="background:' + K[p.k] + '">' + (NUMS[id] || '') + '</span><span class="nm">' + esc(tr(p.n)) + '</span>');
      el.addEventListener('click', () => {
        dayEl.querySelectorAll('li.on').forEach(n => n.classList.remove('on'));
        const li = dayEl.querySelector('li[data-p="' + id + '"]');
        if (li) { li.classList.add('on'); li.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' }); }
      });
      pins.push(new maplibregl.Marker({ element: el, anchor: 'bottom' }).setLngLat(p.ll).addTo(map));
    });
    if (x && i === todayIdx) {
      const hid = [...x.pins].reverse().find(id => P[id].k === 'hotel');
      if (hid) here = new maplibregl.Marker({ element: mkEl('here', '<img class="cn" src="img/c13.svg" alt="" height="26">' + U('You are here')), anchor: 'top', offset: [0, 8] }).setLngLat(P[hid].ll).addTo(map);
    }
    let pts;
    if (!x) pts = legIds.filter(k => T.legs[k].k === 'van' && !T.legs[k].alt).flatMap(legGeo);
    else if (x.legs && T.legs[x.legs[0]].k === 'van') pts = x.legs.flatMap(legGeo);
    else pts = x.pins.map(ll);
    if (!x) pts = pts.concat(CITIES.filter(c => !c[3]).map(c => [c[1], c[2]]));
    const b = pts.reduce((bb, p) => bb.extend(p), new maplibregl.LngLatBounds(pts[0], pts[0]));
    const narrow = narrowQ.matches;
    // overview: low pitch, north up, so the whole route (Vienna included) fits the viewport
    map.fitBounds(b, { padding: narrow ? { top: 60, bottom: 30, left: 64, right: 64 } : { top: 90, bottom: 60, left: 70, right: 70 }, maxZoom: 15, pitch: threeD ? (x ? 55 : 25) : 0, bearing: threeD && x ? -12 : 0, duration: fly && !RM ? 2200 : 0, essential: true });
    togglePins();
  }
  function togglePins() {
    const z = map.getZoom();
    cities.forEach(c => { c.getElement().style.display = z > 10.5 ? 'none' : ''; });
    pins.forEach(p => { const e = p.getElement(); e.style.display = z < 8.5 ? 'none' : ''; e.classList.toggle('short', z < 11); });
  }
  map.on('zoom', togglePins);

  window.MAPSHOW = (i, fly) => { setSeg(null); show(i, fly); };
  function setSeg(key) {
    const src = map.getSource('seg'); if (!src) return;
    const g = key && (window.SEGS || {})[key];
    src.setData({ type: 'FeatureCollection', features: g ? [{ type: 'Feature', properties: { m: g.m }, geometry: { type: 'LineString', coordinates: g.c } }] : [] });
    return g;
  }
  window.SHOWSEG = key => {
    const g = setSeg(key); if (!g) return;
    const b = g.c.reduce((bb, p) => bb.extend(p), new maplibregl.LngLatBounds(g.c[0], g.c[0]));
    const narrow = narrowQ.matches;
    map.fitBounds(b, { padding: narrow ? { top: 60, bottom: 30, left: 40, right: 40 } : { top: 100, bottom: 80, left: 90, right: 90 }, maxZoom: 17, pitch: threeD ? 50 : 0, duration: RM ? 0 : 1400, essential: true });
  };
  window.FOCUSPIN = id => map.flyTo({ center: P[id].ll, zoom: 16, pitch: threeD ? 60 : 0, duration: RM ? 0 : 1600, essential: true });

  document.getElementById('ov').addEventListener('click', () => select(-1));
  document.getElementById('d3').addEventListener('click', e => {
    threeD = !threeD; e.currentTarget.setAttribute('aria-pressed', String(threeD));
    map.setTerrain(threeD ? { source: 'dem', exaggeration: 1.4 } : null);
    map.easeTo({ pitch: threeD ? 55 : 0, bearing: threeD ? -12 : 0, duration: RM ? 0 : 800 });
  });
  document.getElementById('ex').addEventListener('click', e => {
    const on = document.body.classList.toggle('mx'), b = e.currentTarget;
    b.setAttribute('aria-pressed', String(on)); b.querySelector('span').textContent = U(on ? 'Smaller' : 'Bigger');
    map.resize(); show(cur, false);
  });
  narrowQ.addEventListener('change', () => { map.resize(); show(cur, false); });
  map.on('error', e => console.warn(e && e.error));
} catch (e) {
  document.getElementById('err').style.display = 'grid';
}
}
