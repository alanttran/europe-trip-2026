{
const T = window.TRIP, P = T.places;
const K = { hotel: '#e3a21a', sight: '#1d6b57', market: '#d7263d', stop: '#4b5bd6' };
const CITIES = [['Frankfurt', 8.682, 50.11], ['Nuremberg', 11.0775, 49.4539], ['Prague', 14.4213, 50.0875], ['Český Krumlov', 14.3175, 48.8127], ['Vienna', 16.3731, 48.2085], ['Brno', 16.6068, 49.1951, 'alt']];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pd = s => { const [a, b, c] = s.split('-').map(Number); return new Date(a, b - 1, c); };
const fmt = s => pd(s).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
const today = new Date(); today.setHours(0, 0, 0, 0);
const DAYS = T.days;
const todayIdx = DAYS.findIndex(x => pd(x.d).getTime() === today.getTime());
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ll = p => typeof p === 'string' ? P[p].ll : p;
// Alternate plans: a day can list alts; PLAN[i] is the chosen alt index (-1 = main plan).
const PLAN = {};
const D = i => { const x = DAYS[i], k = PLAN[i]; if (!x || !x.alts || k == null || k < 0) return x; return Object.assign({}, x, x.alts[k]); };

// header countdown
{
  const s = pd(T.start), e = pd(T.end), n = Math.round((s - today) / 864e5);
  const cd = document.getElementById('cd'), cl = document.getElementById('cdl');
  if (today < s) { cd.textContent = n + (n === 1 ? ' day' : ' days'); cl.textContent = 'until we leave'; }
  else if (today > e) { cd.textContent = 'Home'; cl.textContent = 'Trip complete'; }
  else { cd.textContent = 'Day ' + todayIdx; cl.textContent = 'Today: ' + DAYS[todayIdx].c; }
}

// panel
const daysEl = document.getElementById('days'), dayEl = document.getElementById('day');
daysEl.innerHTML = '<button type="button" data-i="-1">Overview<small>All days</small></button>' +
  DAYS.map((x, i) => '<button type="button" data-i="' + i + '"' + (i === todayIdx ? ' class="today"' : '') + '>' +
    esc(fmt(x.d).split(', ')[1]) + '<small>' + esc(i === 0 ? 'Depart' : x.c.split(' → ')[0]) + '</small></button>').join('');

function overview() {
  const legs = [['Dec 16–17', 'f', 'Fly San Diego → Frankfurt', 100], ['Dec 17–19', '', 'Frankfurt · 2 nights', 50], ['Dec 19', 'v', 'Van · 531 km via Nuremberg', 66],
    ['Dec 19–22', '', 'Prague · 3 nights', 70], ['Dec 22', 'v', 'Van · 383 km via Český Krumlov', 72], ['Dec 22–26', '', 'Vienna · 4 nights', 90], ['Dec 26', 'f', 'Fly home / on to Beijing', 100]];
  return '<div class="dh"><div><h2>The whole route</h2><p>10 days, 3 cities, 2 van rides, 9 nights</p></div></div><div class="legs">' +
    legs.map(l => '<div class="leg"><span>' + l[0] + '</span><div class="b ' + l[1] + '" style="width:' + l[3] + '%">' + esc(l[2]) + '</div></div>').join('') +
    '</div><p class="note">Pins are approximate. Restaurant links open Google Maps. Map © OpenStreetMap contributors, OpenFreeMap; terrain from Mapzen/AWS Terrain Tiles.</p>';
}
const dur = m => m >= 60 ? Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : '') : m + ' min';
function dayHTML(i) {
  const x = D(i);
  const S = window.SEGS || {};
  const TR = window.TRIP.transit || {}, HT = window.TRIP.howto || {}, cities = new Set();
  let prev = x.pins[0], ride = 0, walk = 0;
  const seenSafe = new Set();
  const lastP = x.it.reduce((a, r, k) => r[2] ? k : a, -1);
  const it = x.it.map((r, ri) => {
    let seg = '';
    if (r[2]) { const key = prev + '-' + r[2], g = S[key]; if (g) { seg = key; if (TR[key]) cities.add(TR[key].c); if (g.m === 'w') walk += g.min; else ride += g.min; } prev = r[2]; }
    const g = seg && S[seg], hop = g ? '<span class="hop">' + (g.m === 'w' ? '🚶 Walk ' : '🚗 Ride ') + dur(g.min) + ' · ' + g.km + ' km from ' + esc(P[seg.split('-')[0]].n) + '</span>' + (TR[seg] ? '<span class="hop pt">🚇 Or by transit: ' + esc(TR[seg].t) + '</span>' : '') : '';
    const sf = r[2] && P[r[2]].safe && !seenSafe.has(r[2]) && (P[r[2]].k !== 'hotel' || ri === lastP) ? (seenSafe.add(r[2]), '<span class="hop sf">🛡 ' + esc(P[r[2]].safe) + '</span>') : '';
    return '<li' + (r[2] ? ' data-p="' + r[2] + '"' + (seg ? ' data-s="' + seg + '"' : '') + ' style="--k:' + K[P[r[2]].k] + '"' : '') + '><span class="t">' + esc(r[0]) + '</span>' + (/^Bedtime|^Sleep on/.test(r[1]) ? '🌙 ' : '') + esc(r[1]) + hop + sf + '</li>';
  }).join('');
  const pt = [...cities].filter(c => HT[c]).map(c => '<div class="eat"><h3>🚇 Public transport in ' + esc(c) + '</h3><p class="pth">' + esc(HT[c]) + '</p></div>').join('');
  const eat = (x.eat || []).map(e => '<div class="eat"><h3>' + esc(e[0]) + '</h3><ul>' + e[1].map(p =>
    '<li><a href="' + esc(p[2]) + '" target="_blank" rel="noopener">' + esc(p[0]) + '</a>' + (p[1] ? ' <span>· ' + esc(p[1]) + '</span>' : '') + '</li>').join('') + '</ul></div>').join('');
  const safe = x.safe ? '<div class="eat"><h3>🛡 Safety today</h3><ul>' + x.safe.map(t => '<li>' + esc(t) + '</li>').join('') + '</ul></div>' : '';
  const clk = t => { const m = t.match(/(\d+):(\d+) (AM|PM)/); return (m[1] % 12 + (m[3] === 'PM' ? 12 : 0)) * 60 + +m[2]; };
  const span = x.go ? clk(x.go[1]) - clk(x.go[0]) : 0;
  const move = ride + walk ? dur(ride + walk) + ' getting around' + (ride && walk ? ' (🚗 ' + dur(ride) + ', 🚶 ' + dur(walk) + ')' : ride ? ' by car' : ' on foot') : '';
  const est = (span ? '<p class="est">🕘 ' + esc(x.go[0]) + ' – ' + esc(x.go[1]) + ' · about ' + dur(Math.round(span / 15) * 15) + ' out</p>' : '') +
    (move ? '<p class="est sub">⏱ ' + (span ? 'Of that, ' : 'About ') + move + '</p>' : '') +
    (x.tip ? '<p class="tip">💡 ' + esc(x.tip) + '</p>' : '');
  const sw = DAYS[i].alts ? '<div class="plans" role="group" aria-label="Plan for this day"><span>Plan:</span>' +
    [[-1, DAYS[i].mainLabel || 'Main', DAYS[i].mainNote]].concat(DAYS[i].alts.map((a, k) => [k, a.label + ' (option)', a.note])).map(([k, l, n]) =>
      '<button type="button" data-alt="' + k + '" aria-pressed="' + ((PLAN[i] == null ? -1 : PLAN[i]) === k) + '"' + (n ? ' title="' + esc(n) + '"' : '') + '>' + esc(l) + (n ? '<small>' + esc(n) + '</small>' : '') + '</button>').join('') + '</div>' : '';
  return '<div class="dh"><div><span class="t">' + esc(fmt(x.d)) + (i === todayIdx ? ' · today' : '') + '</span><h2>' + esc(x.t) + '</h2><p>' + esc(x.c) + '</p>' + sw + est + '<div id="wx">' + wxHTML(i) + '</div></div>' +
    '<div class="nav"><button type="button" id="pv" aria-label="Previous day">‹</button><button type="button" id="nx" aria-label="Next day">›</button></div></div><ol class="tl">' + it + '</ol>' + eat + safe + pt;
}
// live weather (Open-Meteo, no key). Refreshes every 30 min and when the tab comes back.
let WX = null, WXT = 0, WXERR = false;
const WMO = c => c === 0 ? ['☀️', 'Clear'] : c === 1 ? ['🌤️', 'Mostly clear'] : c === 2 ? ['⛅', 'Partly cloudy'] : c === 3 ? ['☁️', 'Overcast'] :
  c <= 48 ? ['🌫️', 'Fog'] : c <= 57 ? ['🌦️', 'Drizzle'] : c <= 67 ? ['🌧️', 'Rain'] : c <= 77 ? ['🌨️', 'Snow'] : c <= 82 ? ['🌦️', 'Showers'] : c <= 86 ? ['🌨️', 'Snow showers'] : ['⛈️', 'Thunderstorms'];
const F = c => Math.round(c * 9 / 5 + 32), R = Math.round;
function wxHTML(i) {
  const x = D(i);
  if (i === 0) return '';
  const cs = x.c.split(' → ').map(n => CITIES.find(c => c[0] === n)).filter(Boolean);
  if (!cs.length) return '';
  if (!WX) return '<p class="wx">' + (WXERR ? 'Weather is unavailable right now.' : 'Loading the forecast…') + '</p>';
  const rows = cs.map(c => {
    const w = WX[c[0]], d = w && w.d[x.d];
    if (!d) return '<li>' + esc(c[0]) + ': forecast not out yet (about 2 weeks ahead)</li>';
    const [ic, tx] = WMO(d.c), now = i === todayIdx && w.now ? ' · now ' + R(w.now.temperature_2m) + '°C / ' + F(w.now.temperature_2m) + '°F' : '';
    return '<li><span class="ic" aria-hidden="true">' + ic + '</span><b>' + esc(c[0]) + '</b> ' + tx + ' · ' + R(d.hi) + '° / ' + R(d.lo) + '°C (' + F(d.hi) + '° / ' + F(d.lo) + '°F)' +
      (d.p != null ? ' · 💧 ' + d.p + '%' : '') + (d.s > 0 ? ' · ❄️ ' + (Math.round(d.s * 10) / 10) + ' cm' : '') + now + '</li>';
  }).join('');
  return '<ul class="wx">' + rows + '</ul><p class="wxs">Live forecast from <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>, updated ' +
    new Date(WXT).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) + '</p>';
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

let cur = -2;
function select(i, fly = true) {
  cur = i;
  for (const b of daysEl.children) b.setAttribute('aria-pressed', String(+b.dataset.i === i));
  const b = daysEl.querySelector('[data-i="' + i + '"]'); b && b.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  dayEl.innerHTML = i < 0 ? overview() : dayHTML(i);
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
  if (pb) { PLAN[cur] = +pb.dataset.alt; dayEl.innerHTML = dayHTML(cur); wire(cur); if (window.MAPSHOW) window.MAPSHOW(cur, true); return; }
  const li = e.target.closest('li[data-p]'); if (!li) return;
  dayEl.querySelectorAll('li.on').forEach(n => n.classList.remove('on')); li.classList.add('on');
  if (li.dataset.s && window.SHOWSEG) window.SHOWSEG(li.dataset.s); else if (window.FOCUSPIN) { window.SHOWSEG && window.SHOWSEG(null); window.FOCUSPIN(li.dataset.p); }
});
const h = location.hash.match(/^#day-(\d+)$/);
select(h ? Math.min(DAYS.length - 1, +h[1]) : (todayIdx >= 0 ? todayIdx : -1), false);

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
  map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');
  let threeD = true, rotating = false;
  const legIds = Object.keys(T.legs);

  map.on('load', () => {
    map.addSource('dem', { type: 'raster-dem', tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'], encoding: 'terrarium', tileSize: 256, maxzoom: 14 });
    const firstSym = map.getStyle().layers.find(l => l.type === 'symbol');
    map.addLayer({ id: 'hills', type: 'hillshade', source: 'dem', paint: { 'hillshade-exaggeration': .35, 'hillshade-shadow-color': '#0f3b2e' } }, firstSym && firstSym.id);
    map.setTerrain({ source: 'dem', exaggeration: 1.4 });
    map.addSource('legs', { type: 'geojson', data: { type: 'FeatureCollection', features: legIds.map(id => ({ type: 'Feature', properties: { id, k: T.legs[id].k, alt: !!T.legs[id].alt }, geometry: { type: 'LineString', coordinates: legGeo(id) } })) } });
    map.addLayer({ id: 'legs-casing', type: 'line', source: 'legs', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#fff', 'line-width': 7, 'line-opacity': .8 } });
    map.addLayer({ id: 'legs', type: 'line', source: 'legs', filter: ['==', ['get', 'k'], 'van'], layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': '#d7263d', 'line-width': ['interpolate', ['linear'], ['zoom'], 5, 3, 12, 6] } });
    map.addLayer({ id: 'legs-f', type: 'line', source: 'legs', filter: ['==', ['get', 'k'], 'flight'], layout: { 'line-cap': 'round' },
      paint: { 'line-color': '#4b5bd6', 'line-width': 3, 'line-dasharray': [2, 1.5] } });
    map.addSource('seg', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
    map.addLayer({ id: 'seg-casing', type: 'line', source: 'seg', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#fff', 'line-width': 9 } });
    map.addLayer({ id: 'seg-d', type: 'line', source: 'seg', filter: ['==', ['get', 'm'], 'd'], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#e07a00', 'line-width': 5 } });
    map.addLayer({ id: 'seg-w', type: 'line', source: 'seg', filter: ['==', ['get', 'm'], 'w'], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#0a8f6a', 'line-width': 5, 'line-dasharray': [0.1, 1.8] } });
    cities.forEach(c => c.addTo(map));
    show(cur, false);
  });

  const mkEl = (cls, html) => { const e = document.createElement('button'); e.type = 'button'; e.className = 'pin ' + cls; e.innerHTML = html; return e; };
  const cities = CITIES.filter(c => !c[3]).map(([n, lo, la]) => new maplibregl.Marker({ element: mkEl('city', esc(n)), anchor: 'bottom' }).setLngLat([lo, la]));
  let pins = [], here = null;

  function show(i, fly) {
    pins.forEach(p => p.remove()); pins = [];
    if (here) { here.remove(); here = null; }
    const x = i < 0 ? null : D(i);
    const active = x ? x.legs || [] : legIds.filter(k => !T.legs[k].alt);
    if (map.getLayer('legs')) {
      const op = ['case', ['in', ['get', 'id'], ['literal', active]], 1, ['get', 'alt'], 0, .25];
      map.setPaintProperty('legs', 'line-opacity', op); map.setPaintProperty('legs-f', 'line-opacity', op); map.setPaintProperty('legs-casing', 'line-opacity', ['*', op, .8]);
    }
    (x ? x.pins : []).forEach(id => {
      const p = P[id], el = mkEl('', '<b style="background:' + K[p.k] + '"></b>' + esc(p.n));
      el.addEventListener('click', () => {
        dayEl.querySelectorAll('li.on').forEach(n => n.classList.remove('on'));
        const li = dayEl.querySelector('li[data-p="' + id + '"]');
        if (li) { li.classList.add('on'); li.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' }); }
      });
      pins.push(new maplibregl.Marker({ element: el, anchor: 'bottom' }).setLngLat(p.ll).addTo(map));
    });
    if (x && i === todayIdx) {
      const hid = [...x.pins].reverse().find(id => P[id].k === 'hotel');
      if (hid) here = new maplibregl.Marker({ element: mkEl('here', 'You are here'), anchor: 'top', offset: [0, 8] }).setLngLat(P[hid].ll).addTo(map);
    }
    let pts;
    if (!x) pts = legIds.filter(k => T.legs[k].k === 'van' && !T.legs[k].alt).flatMap(legGeo);
    else if (x.legs && T.legs[x.legs[0]].k === 'van') pts = x.legs.flatMap(legGeo);
    else pts = x.pins.map(ll);
    const b = pts.reduce((bb, p) => bb.extend(p), new maplibregl.LngLatBounds(pts[0], pts[0]));
    const narrow = innerWidth < 860;
    map.fitBounds(b, { padding: narrow ? 50 : { top: 90, bottom: 60, left: 70, right: 70 }, maxZoom: 15, pitch: threeD ? 55 : 0, bearing: threeD ? -12 : 0, duration: fly && !RM ? 2200 : 0, essential: true });
    togglePins();
  }
  function togglePins() {
    const z = map.getZoom();
    cities.forEach(c => { c.getElement().style.display = z > 10.5 ? 'none' : ''; });
    pins.forEach(p => { p.getElement().style.display = z < 8.5 ? 'none' : ''; });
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
    const narrow = innerWidth < 860;
    map.fitBounds(b, { padding: narrow ? 60 : { top: 100, bottom: 80, left: 90, right: 90 }, maxZoom: 17, pitch: threeD ? 50 : 0, duration: RM ? 0 : 1400, essential: true });
  };
  window.FOCUSPIN = id => map.flyTo({ center: P[id].ll, zoom: 16, pitch: threeD ? 60 : 0, duration: RM ? 0 : 1600, essential: true });

  document.getElementById('ov').addEventListener('click', () => select(-1));
  document.getElementById('d3').addEventListener('click', e => {
    threeD = !threeD; e.currentTarget.setAttribute('aria-pressed', String(threeD));
    map.setTerrain(threeD ? { source: 'dem', exaggeration: 1.4 } : null);
    map.easeTo({ pitch: threeD ? 55 : 0, bearing: threeD ? -12 : 0, duration: RM ? 0 : 800 });
  });
  document.getElementById('rt').addEventListener('click', e => {
    rotating = !rotating; e.currentTarget.setAttribute('aria-pressed', String(rotating));
    const spin = () => { if (!rotating) return; map.setBearing(map.getBearing() + .08); requestAnimationFrame(spin); };
    spin();
  });
  map.on('mousedown', () => { if (rotating) document.getElementById('rt').click(); });
  map.on('touchstart', () => { if (rotating) document.getElementById('rt').click(); });
  map.on('error', e => console.warn(e && e.error));
} catch (e) {
  document.getElementById('err').style.display = 'grid';
}
}
