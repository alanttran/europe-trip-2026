// Offline cache: network first, falls back to the last copy seen (page, data, libraries, fonts, map tiles already viewed).
const C = 'trip-v15s';
// Pre-cache the app shell at install so it opens offline right after "Add to Home Screen".
const SHELL = ['./', 'manifest.webmanifest', 'img/icon-192.png', 'img/icon-512.png', 'img/apple-touch-icon.png', 'img/favicon.svg', 'castle.html', 'klementinum.html', 'img/c07.svg', ...['04','05','08','09','10','11','12','13','14','15','16','17','18','19','20','21','22','23'].map(n => 'img/c' + n + '.svg'), ...['ov_0','ov_1','tk_0','lb_0','lb_1','lb_2','lb_3','md_0','md_1','md_2','tw_0','tw_1','tw_2','cb_0','cb_1','cb_2','mc_0','mc_1'].map(n => 'img/klem/' + n + '.jpg'), ...['c1_0.jpg','c1_1.jpg','c2_0.jpg','c2_1.jpg','c2_2.jpg','c2_3.jpg','gd_0.jpg','gd_1.jpg','gd_2.jpg','gd_3.jpg','gd_4.jpg','gd_5.jpg','george.jpg','gl_0.jpg','gl_1.jpg','gl_2.jpg','gl_3.jpg','gl_4.jpg','golden.jpg','gt_0.jpg','gt_1.jpg','gt_2.jpg','hall.jpg','lb_0.jpg','lb_1.jpg','lb_2.jpg','lb_3.jpg','lb_4.jpg','lobkowicz.jpg','matthias.jpg','ov_0.jpg','ov_1.jpg','overview.jpg','palace.jpg','pg_0.jpg','pg_1.jpg','pg_2.jpg','pt_0.jpg','pt_1.jpg','pt_2.jpg','rb_0.jpg','rb_1.jpg','rb_2.jpg','rp_0.jpg','rp_1.jpg','rp_2.jpg','rp_3.jpg','second.jpg','sg_0.jpg','sg_1.jpg','sg_2.jpg','sg_3.jpg','sg_7.jpg','sp_0.jpg','sp_1.jpg','hradcany.jpg','hd_0.jpg','hd_1.jpg','hd_2.jpg','hd_3.jpg','hd_4.jpg','hd_5.jpg','hd_6.jpg','cernin.jpg','loreta.jpg','cz_0.jpg','cz_1.jpg','cz_2.jpg','cz_3.jpg','lo_0.jpg','lo_1.jpg','lo_2.jpg','lo_3.jpg','lo_4.jpg','sq_0.jpg','sq_1.jpg','sq_2.jpg','square.jpg','vitus.jpg','vt_0.jpg','vt_1.jpg','vt_2.jpg','vt_3.jpg','vt_4.jpg','vt_5.jpg','vt_7.jpg','vt_8.jpg','vt_9.jpg','vt_10.jpg','vt_11.jpg','vt_12.jpg','vt_13.jpg','vt_14.jpg','vt_15.jpg','vt_16.jpg','vt_17.jpg','vt_18.jpg','vt_19.jpg','vt_20.jpg','vt_21.jpg','vt_22.jpg','vt_23.jpg','vt_24.jpg','vt_25.jpg','sg_4.jpg','sg_6.jpg','gl_5.jpg','gd_6.jpg','gd_8.jpg','rp_4.jpg'].map(n => 'img/castle/' + n)];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).catch(() => {})); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.hostname === 'api.open-meteo.com') return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match(r, { ignoreSearch: r.mode === 'navigate' }).then(m => m || Response.error())));
});
