/* مُرافقي — prototype app (demo only) */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const APP = $('#app');
const JD = 'د.أ';

/* ---------- icons ---------- */
const P = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  bell: '<path d="M6 9a6 6 0 0112 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 21a2 2 0 004 0"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  pin: '<path d="M12 22s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  star: '<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2 6.4 20.2l1.1-6.3L2.9 9.5l6.3-.9z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  chev: '<path d="M15 5l-7 7 7 7"/>',
  back: '<path d="M9 5l7 7-7 7"/>',
  phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2"/>',
  chat: '<path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  heart: '<path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0112 7a4.5 4.5 0 018 2.5C20 15.4 12 20 12 20z"/>',
  syringe: '<path d="M18 2l4 4M20 4l-9.5 9.5M14 4l6 6M8 16l-3 3M3 21l2-2"/><path d="M15 7L6.5 15.5l2 2L17 9"/>',
  bone: '<path d="M7 17a3 3 0 11-3-3l3-3 3-3a3 3 0 113 3 3 3 0 113 3l-3 3-3 3a3 3 0 11-3-3z"/>',
  hands: '<path d="M7 11V6a2 2 0 014 0v5"/><path d="M11 10V4a2 2 0 014 0v7"/><path d="M15 9a2 2 0 014 0v4a8 8 0 01-8 8 7 7 0 01-6-3.5L3 14a2 2 0 013.4-2L8 14"/>',
  steth: '<path d="M6 3v6a5 5 0 0010 0V3"/><path d="M11 14v2a5 5 0 0010 0v-2"/><circle cx="21" cy="12" r="2"/>',
  drop: '<path d="M12 3s7 7.5 7 12a7 7 0 01-14 0c0-4.5 7-12 7-12z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>',
  cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 9v.01M18 15v.01"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  wallet: '<path d="M3 7a2 2 0 012-2h13v4"/><path d="M3 7v11a2 2 0 002 2h15V9H5a2 2 0 01-2-2z"/><circle cx="16" cy="14.5" r="1.2"/>',
  upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 002 2h12a2 2 0 002-2v-3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.01"/>',
  nav: '<path d="M3 11l18-8-8 18-2-8z"/>',
  power: '<path d="M12 3v9"/><path d="M6.3 6.3a8 8 0 1011.4 0"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5 6.5-5s5.5 1.5 6.5 5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14.5c2.4.3 4 1.8 4.6 4.5"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-2.9 1.2V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-2.9-1.2l-.1.1a2 2 0 11-2.8-2.8l.1-.1A1.7 1.7 0 003 15H3a2 2 0 110-4h.1a1.7 1.7 0 001.2-2.9l-.1-.1a2 2 0 112.8-2.8l.1.1A1.7 1.7 0 009 4.1V4a2 2 0 114 0v.1a1.7 1.7 0 002.9 1.2l.1-.1a2 2 0 112.8 2.8l-.1.1A1.7 1.7 0 0019.9 11h.1a2 2 0 110 4z"/>',
  file: '<path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  locate: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  send: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
  swap: '<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
  spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
  bag: '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M12 11v5M9.5 13.5h5"/>',
  logout: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>',
  head: '<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="14" width="4" height="6" rx="2"/><rect x="17" y="14" width="4" height="6" rx="2"/>',
  turn: '<path d="M14 20v-7a3 3 0 00-3-3H5M9 6l-4 4 4 4"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
};
const I = (n, c = '') => `<svg class="ico ${c}" viewBox="0 0 24 24">${P[n] || ''}</svg>`;
const STAR = `<svg class="ico star" viewBox="0 0 24 24">${P.star}</svg>`;
const VER = `<svg class="ico ver" viewBox="0 0 24 24" style="fill:var(--t5);stroke:#fff;stroke-width:2"><path d="M12 2l2.4 2 3.1-.3.9 3 2.7 1.6-1 2.9 1 2.9-2.7 1.6-.9 3-3.1-.3L12 22l-2.4-2-3.1.3-.9-3-2.7-1.6 1-2.9-1-2.9 2.7-1.6.9-3 3.1.3z"/><path d="M8.5 12.2l2.3 2.3 4.7-4.8" fill="none"/></svg>`;
const img = (id, w, h, cls = '', alt = '') => `<img class="${cls}" src="${U(id, w, h)}" alt="${alt}" loading="lazy" onerror="this.onerror=null;this.classList.add('imgFb');this.removeAttribute('src')">`;
const catOf = id => CATS.find(c => c.id === id);
const provOf = id => PROVIDERS.find(p => p.id === id);
const svcOf = id => SERVICES.find(s => s.id === id);
function km(a, b) { const R = 6371, t = x => x * Math.PI / 180, dLa = t(b.lat - a.lat), dLo = t(b.lng - a.lng); const h = Math.sin(dLa / 2) ** 2 + Math.cos(t(a.lat)) * Math.cos(t(b.lat)) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); }
const dist = p => km(HOME, p).toFixed(1);
const minPrice = cat => Math.min(...SERVICES.filter(s => s.cat === cat).map(s => s.price));

/* ---------- state + router ---------- */
const S = { stack: [], cat: 'all', sel: 'p1', b: null, online: false, trip: null, pvTrip: null, admTab: 'dash', ordF: 'all', svcPrice: {}, rating: 5 };
let maps = [], timers = [];
const later = (f, ms) => { const t = setTimeout(f, ms); timers.push(t); return t; };
const every = (f, ms) => { const t = setInterval(f, ms); timers.push(t); return t; };
function cleanup() { timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers = []; maps.forEach(m => { try { m.remove(); } catch (e) { } }); maps = []; }
let cur = null;
function go(name, arg, opts = {}) {
  if (cur && !opts.replace && !opts.back) S.stack.push(cur);
  cur = { name, arg };
  cleanup();
  const v = V[name](arg);
  APP.classList.toggle('wide', name === 'admin');
  APP.innerHTML = `<div class="view ${v.cls || ''} ${opts.back ? 'enterBack' : 'enter'}" id="vw">${v.html}</div>${v.nav || ''}<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="rg" x1="0" x2="1"><stop offset="0" stop-color="#22c3c3"/><stop offset="1" stop-color="#0e7c86"/></linearGradient></defs></svg>`;
  if (v.after) v.after();
  bindRipples();
}
function back() { const p = S.stack.pop(); if (p) go(p.name, p.arg, { back: true }); }
function reset(name, arg) { S.stack = []; cur = null; go(name, arg); }
function bindRipples() {
  $$('.btn').forEach(b => b.addEventListener('pointerdown', e => {
    const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height), d = document.createElement('span');
    d.className = 'rip'; d.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`; b.appendChild(d); setTimeout(() => d.remove(), 650);
  }));
}
function toast(t, ico = 'check') { $$('.toast').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = I(ico) + t; APP.appendChild(d); setTimeout(() => d.remove(), 2900); }
function sheet(html, after) { const o = document.createElement('div'); o.className = 'ov'; o.innerHTML = `<div class="box"><div class="grab" style="width:44px;height:5px;border-radius:9px;background:#cfdfe0;margin:0 auto 14px"></div>${html}</div>`; o.addEventListener('click', e => { if (e.target === o) o.remove(); }); APP.appendChild(o); bindRipples(); after && after(o); return o; }
const closeSheet = () => $$('.ov').forEach(o => o.remove());
function hearts(n = 14) { for (let i = 0; i < n; i++) { const h = document.createElement('div'); h.className = 'heart'; h.innerHTML = `<svg class="ico" viewBox="0 0 24 24" style="fill:currentColor;stroke:none;width:${18 + Math.random() * 18}px;height:${18 + Math.random() * 18}px">${P.heart}</svg>`; h.style.left = (10 + Math.random() * 80) + '%'; h.style.bottom = (8 + Math.random() * 20) + '%'; h.style.animationDelay = (Math.random() * .8) + 's'; h.style.color = ['#ff6b5e', '#22c3c3', '#f6b94a'][i % 3]; APP.appendChild(h); setTimeout(() => h.remove(), 3500); } }

/* ---------- maps ---------- */
function mkMap(el, center, zoom = 14, dark = false, opts = {}) {
  const m = L.map(el, { zoomControl: false, attributionControl: true, ...opts }).setView([center.lat, center.lng], zoom);
  if (dark) {
    const E = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/';
    L.tileLayer(E + 'World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, maxNativeZoom: 16, className: 'dk', attribution: '© Esri' }).addTo(m);
    L.tileLayer(E + 'World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, maxNativeZoom: 16 }).addTo(m);
  } else {
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, className: 'lt', attribution: '© OpenStreetMap' }).addTo(m);
  }
  m.attributionControl.setPrefix(false);
  maps.push(m); setTimeout(() => m.invalidateSize(), 200); return m;
}
const meIcon = () => L.divIcon({ className: '', html: '<div class="meR"><div class="me"></div></div>', iconSize: [22, 22], iconAnchor: [11, 11] });
const homeIcon = () => L.divIcon({ className: '', html: `<div class="homeMk">${I('home')}</div>`, iconSize: [42, 42], iconAnchor: [21, 21] });
const provIcon = (p, sel) => L.divIcon({ className: '', html: `<div class="mk ${sel ? 'sel' : ''} ${p.online ? '' : 'off'}" style="--c:${catOf(p.cat).color}">${p.online ? '<i class="pls"></i>' : ''}<i class="pin"></i>${img(p.img, 120, 120)}</div>`, iconSize: [54, 54], iconAnchor: [27, 54] });
const carIcon = p => L.divIcon({ className: '', html: `<div class="car">${img(p.img, 100, 100)}</div>`, iconSize: [46, 46], iconAnchor: [23, 23] });
function fakeRoute(a, b) { const pts = [], n = 40, mx = (a.lat + b.lat) / 2 + (b.lng - a.lng) * .25, my = (a.lng + b.lng) / 2 - (b.lat - a.lat) * .25; for (let i = 0; i <= n; i++) { const t = i / n; pts.push([(1 - t) ** 2 * a.lat + 2 * (1 - t) * t * mx + t * t * b.lat, (1 - t) ** 2 * a.lng + 2 * (1 - t) * t * my + t * t * b.lng]); } return pts; }
async function getRoute(a, b) {
  try {
    const c = new AbortController(); setTimeout(() => c.abort(), 3500);
    const r = await fetch(`https://router.project-osrm.org/route/v1/driving/${a.lng},${a.lat};${b.lng},${b.lat}?overview=full&geometries=geojson`, { signal: c.signal });
    const j = await r.json(); const co = j.routes[0].geometry.coordinates.map(x => [x[1], x[0]]); if (co.length > 3) return co;
  } catch (e) { }
  return fakeRoute(a, b);
}
function drawRoute(m, pts, dark) {
  L.polyline(pts, { color: dark ? '#0b3a42' : '#bfe9ea', weight: 11, opacity: .9 }).addTo(m);
  const l = L.polyline(pts, { color: '#14a3a8', weight: 5, dashArray: '1 12', lineCap: 'round' }).addTo(m);
  L.polyline(pts, { color: dark ? '#22c3c3' : '#0e7c86', weight: 5, opacity: .85 }).addTo(m);
  return l;
}
function alongRoute(pts, t) { const i = Math.min(pts.length - 1, Math.floor(t * (pts.length - 1))); return pts[i]; }

/* ---------- shared bits ---------- */
const pNav = on => `<nav class="nav">
  <button class="${on === 'home' ? 'on' : ''}" onclick="reset('home')">${I('home')}الرئيسية</button>
  <button class="${on === 'book' ? 'on' : ''}" onclick="reset('bookings')">${I('cal')}مواعيدي</button>
  <button class="mid" onclick="reset('map')">${I('map')}</button>
  <button class="${on === 'chat' ? 'on' : ''}" onclick="go('chat','p1')">${I('chat')}الرسائل</button>
  <button class="${on === 'me' ? 'on' : ''}" onclick="reset('profile')">${I('user')}حسابي</button></nav>`;
const vNav = on => `<nav class="nav">
  <button class="${on === 'home' ? 'on' : ''}" onclick="reset('pvHome')">${I('home')}الرئيسية</button>
  <button class="${on === 'sch' ? 'on' : ''}" onclick="reset('pvSched')">${I('cal')}جدولي</button>
  <button class="mid" onclick="toggleOnline()">${I('power')}</button>
  <button class="${on === 'earn' ? 'on' : ''}" onclick="reset('pvEarn')">${I('wallet')}أرباحي</button>
  <button class="${on === 'me' ? 'on' : ''}" onclick="reset('pvProfile')">${I('user')}ملفي</button></nav>`;
const bar = (t, extra = '') => `<div class="bar"><button class="iconBtn" onclick="back()">${I('back')}</button><h3>${t}</h3><div class="ms" style="display:flex;gap:8px">${extra}</div></div>`;
const provCard = (p, i = 0) => `<button class="pc" style="animation:fadeUp .6s ${i * .08}s both" onclick="go('prov','${p.id}')"><div class="ph">${img(p.img, 420, 320)}<span class="on">${p.online ? 'متاح الآن' : 'غير متاح'}</span><span class="rt">${STAR}${p.rating} <small style="opacity:.8">(${p.reviews})</small></span></div><div class="bd"><b>${p.name} ${VER}</b><span>${p.title}</span><div class="ft"><span style="display:flex;gap:4px;align-items:center">${I('pin')}${dist(p)} كم</span><span class="price">من ${minPrice(p.cat)} <small>${JD}</small></span></div></div></button>`;

/* =========================================================== VIEWS */
const V = {};

V.splash = () => ({
  cls: 'splash noPad', html: `<i class="blob b1"></i><i class="blob b2"></i><i class="blob b3"></i>
  <img class="wm" src="img/wordmark-white.png" alt="مرافقي">
  <div class="tag">ثقة • أمان • رعاية</div><div class="sub">للرعاية والمرافقة المنزلية</div>
  <svg class="ecg" viewBox="0 0 430 90" preserveAspectRatio="none"><defs><linearGradient id="eg"><stop offset="0" stop-color="#22c3c3" stop-opacity="0"/><stop offset=".5" stop-color="#7ff0ec"/><stop offset="1" stop-color="#22c3c3" stop-opacity="0"/></linearGradient></defs><path d="M0 50h120l14-22 16 52 18-74 14 60 10-16h40l10-12 12 12h176"/></svg>
  <div class="load"><i></i></div>`,
  after: () => later(() => go('onb', 0, { replace: true }), 2900)
});

V.onb = i => {
  const o = ONB[i];
  return {
    cls: 'onb noPad', html: `<button class="skip" onclick="reset('roles')">تخطي</button><div class="ph"><img src="https://images.unsplash.com/photo-${o.img}?auto=format&w=1400&q=70" style="object-position:${o.pos||'50% 50%'}" alt=""></div>
    <div class="cnt"><span class="chip" style="background:rgba(34,195,195,.18);color:#9ff1ee">${I('shield')}مقدمو خدمة مرخّصون</span><h1>${o.t}</h1><p>${o.s}</p>
    <div class="dots">${ONB.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
    <button class="btn block" onclick="${i < 2 ? `go('onb',${i + 1},{replace:true})` : `reset('roles')`}"><span class="shine"></span>${i < 2 ? 'التالي' : 'ابدأ الآن'}</button></div>`
  };
};

V.roles = () => ({
  cls: 'roles', html: `<img class="wm" src="img/wordmark-white.png" alt=""><p class="hint">نسخة تجريبية • اختار الواجهة اللي بدك تجربها</p>
  ${[['auth', '1765896387398-1e1ae8d2eb85', 'تطبيق المريض والعائلة', 'اطلب ممرض أو طبيب أو أخصائي أو مرافق قريب منك على الخريطة وتابعه لحد باب البيت.'],
    ['pvHome', '1594824476967-48c8b964273f', 'تطبيق مقدم الخدمة', 'استقبل الطلبات القريبة منك، اقبلها، وتوجّه للمريض بالخريطة وسجّل تقرير الزيارة.'],
    ['admin', '1631815588090-d4bfec5b1ccb', 'لوحة الإدارة', 'اعتماد مقدمي الخدمة، الخدمات والأسعار والعمولة، الطلبات، والإحصائيات والخريطة الحية.']]
    .map((r, i) => `<button class="role" style="animation-delay:${i * .1}s" onclick="reset('${r[0]}')"><div class="im">${img(r[1], 260, 260)}</div><div><b>${r[2]}</b><span>${r[3]}</span></div><i class="go">${I('chev')}</i></button>`).join('')}
  <p class="note" style="text-align:center;margin-top:10px">الأسماء والأسعار والبيانات في هذه النسخة تجريبية</p>`
});

V.auth = () => ({
  cls: 'auth noPad', html: `<div class="top">${img('1765896387398-1e1ae8d2eb85', 900, 700)}<img class="wm" src="img/wordmark-white.png" alt=""></div>
  <div class="frm"><h2>أهلاً فيك 👋</h2><p class="note">سجّل دخولك برقم موبايلك، وبنبعتلك رمز تحقق.</p>
  <label class="field"><span class="cc">+962</span><input id="ph" inputmode="tel" value="79 123 4567"></label>
  <button class="btn block" onclick="go('otp')"><span class="shine"></span>إرسال رمز التحقق</button>
  <p class="note" style="margin-top:16px;text-align:center">أو تابع بحساب <b style="color:var(--t7)">Google</b> أو <b style="color:var(--t7)">Apple</b></p></div>`
});

V.otp = () => ({
  cls: 'auth noPad', html: `${bar('رمز التحقق')}<div class="frm"><h2>أدخل الرمز</h2><p class="note">بعتنا رمز من 4 أرقام على الرقم <bdi dir="ltr" style="font-weight:700">+962 79 123 4567</bdi></p>
  <div class="otp">${[4, 8, 2, 6].map(n => `<input maxlength="1" value="${n}">`).join('')}</div>
  <button class="btn block" onclick="reset('home')">تأكيد والدخول</button><p class="note" style="text-align:center;margin-top:14px">إعادة الإرسال بعد 0:45</p></div>`
});

/* ---------- patient: home ---------- */
V.home = () => {
  const near = [...PROVIDERS].filter(p => p.online).sort((a, b) => km(HOME, a) - km(HOME, b));
  return {
    html: `<div class="hdr"><div class="av">ع</div><div><small>${I('pin')}${HOME.area}، عمّان</small><b>مساء الخير، عمر</b></div>
    <button class="iconBtn ms" onclick="reset('roles')" title="تبديل الواجهة">${I('swap')}</button><button class="iconBtn" onclick="notifs()">${I('bell')}<i class="badge"></i></button></div>
    <div class="hero" id="hero">${HERO.map((h, i) => `<div class="sl ${i ? '' : 'on'}">${img(h.img, 900, 500)}<div class="tx"><b>${h.t}</b><span>${h.s}</span><button class="btn sm light" style="align-self:flex-start" onclick="reset('map')">اطلب الآن ${I('chev')}</button></div></div>`).join('')}<div class="dots">${HERO.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>
    <button class="search" style="width:calc(100% - 36px)" onclick="reset('map')">${I('search')}ابحث عن خدمة أو مقدم خدمة…<span class="ms chip">${I('map')}الخريطة</span></button>
    <div class="sec"><h4>شو بتحتاج اليوم؟</h4></div>
    <div class="cats">${CATS.map((c, i) => `<button class="cat" style="animation-delay:${i * .06}s" onclick="S.cat='${c.id}';reset('map')">${img(c.img, 360, 300)}<i class="ci">${I(c.icon)}</i><b>${c.name}</b></button>`).join('')}
      <button class="cat map" onclick="S.cat='all';reset('map')"><i class="ci">${I('map')}</i><b>كل الخدمات على الخريطة</b></button></div>
    <div class="sos"><i class="pul">${I('alert')}</i><div><b>حالة طارئة؟</b><small>مرافقي للرعاية المنزلية، للطوارئ اتصل على 911 فوراً</small></div><a class="btn xs coral ms" href="tel:911">اتصال</a></div>
    <div class="sec"><h4>متاحين حواليك الآن</h4><a onclick="reset('map')">عرض الكل</a></div>
    <div class="hs">${near.slice(0, 6).map(provCard).join('')}</div>
    <div class="sec" style="padding-top:6px"><h4>موعدك القادم</h4><a onclick="reset('bookings')">مواعيدي</a></div>
    <div class="list"><button class="row" onclick="go('prov','p5')"><div class="im">${img('1712215544003-af10130f8eb3', 140, 140)}</div><div><b>جلسة علاج طبيعي</b><small>أحمد الزعبي • غداً 5:00 م • للوالدة</small></div><span class="st live end">مؤكد</span></button></div>
    <div class="card" style="margin-top:8px;background:linear-gradient(135deg,#063d47,#0e7c86);color:#fff"><h5 style="color:#fff">${I('shield')}ليش مُرافقي؟</h5>
    <div class="badges">${['ترخيص مهني موثّق', 'فحص عدم محكومية', 'تقييمات حقيقية', 'تتبع مباشر للزيارة', 'تقرير طبي بعد كل زيارة'].map(x => `<span class="chip" style="background:rgba(255,255,255,.12);color:#dff7f6">${I('check')}${x}</span>`).join('')}</div></div>`,
    nav: pNav('home'),
    after: () => { let k = 0; every(() => { const s = $$('#hero .sl'), d = $$('#hero .dots i'); if (!s.length) return; s[k].classList.remove('on'); d[k].classList.remove('on'); k = (k + 1) % s.length; s[k].classList.add('on'); d[k].classList.add('on'); }, 4200); }
  };
};
function sosSheet() { sheet(`<h3>مساعدة عاجلة</h3><p class="note" style="margin:10px 0 16px">للحالات الطارئة اتصل بالإسعاف على 911 فوراً. وفريق دعم مرافقي متاح 24 ساعة.</p><a class="btn block coral" href="tel:911">${I('phone')}اتصال 911</a><button class="btn block ghost" style="margin-top:10px" onclick="closeSheet();toast('تم إبلاغ فريق الدعم','head')">التواصل مع دعم مرافقي</button>`); }
function notifs() {
  sheet(`<h3 style="margin-bottom:12px">الإشعارات</h3><div class="list" style="padding:0">
  ${[['check', 'تم تأكيد موعد العلاج الطبيعي', 'أحمد الزعبي • غداً 5:00 م'], ['file', 'تقرير زيارة جديد', 'سارة الخطيب أضافت قراءات الضغط والسكر للوالدة'], ['tag', 'خصم 20% على أول زيارة تحاليل', 'استخدم الكود CARE20']].map(n => `<div class="row"><div class="im">${I(n[0])}</div><div><b>${n[1]}</b><small>${n[2]}</small></div></div>`).join('')}</div>`);
}

/* ---------- patient: map ---------- */
V.map = () => {
  const list = PROVIDERS.filter(p => S.cat === 'all' || p.cat === S.cat);
  if (!list.find(p => p.id === S.sel)) S.sel = (list.find(p => p.online) || list[0]).id;
  return {
    cls: 'noPad', html: `<div class="mapWrap"><div class="lmap" id="m"></div></div>
    <div class="mapTop"><div class="search">${I('search')}<span>${S.cat === 'all' ? 'كل الخدمات' : catOf(S.cat).name}</span><span class="ms chip" style="background:#e9fbf3;color:#047857">${list.filter(p => p.online).length} متاح حولك</span></div>
    <div class="chips"><span class="chip ${S.cat === 'all' ? 'on' : ''}" onclick="S.cat='all';go('map',0,{replace:true})">الكل</span>${CATS.map(c => `<span class="chip ${S.cat === c.id ? 'on' : ''}" onclick="S.cat='${c.id}';go('map',0,{replace:true})">${I(c.icon)}${c.short}</span>`).join('')}</div></div>
    <button class="fab" style="left:14px;bottom:250px" onclick="maps[0].flyTo([HOME.lat,HOME.lng],15)">${I('locate')}</button>
    <div class="sheet" id="sh"></div>`,
    nav: '',
    after: () => {
      const m = mkMap('m', HOME, 14);
      L.marker([HOME.lat, HOME.lng], { icon: meIcon(), zIndexOffset: 1000 }).addTo(m);
      L.circle([HOME.lat, HOME.lng], { radius: 2500, color: '#14a3a8', weight: 1, fillOpacity: .05, dashArray: '4 6' }).addTo(m);
      const mk = {};
      list.forEach((p, i) => { setTimeout(() => { if (!maps.includes(m)) return; mk[p.id] = L.marker([p.lat, p.lng], { icon: provIcon(p, p.id === S.sel) }).addTo(m).on('click', () => { S.sel = p.id; list.forEach(q => mk[q.id] && mk[q.id].setIcon(provIcon(q, q.id === S.sel))); fillSheet(); m.panTo([p.lat - .004, p.lng]); }); }, 150 + i * 90); });
      fillSheet();
      function fillSheet() {
        const p = provOf(S.sel), c = catOf(p.cat);
        $('#sh').innerHTML = `<div class="grab"></div><div style="display:flex;gap:12px;align-items:center" class="reveal"><div style="width:68px;height:68px;border-radius:20px;overflow:hidden;flex:none">${img(p.img, 160, 160)}</div><div style="flex:1"><b style="font-size:16px;display:flex;gap:5px;align-items:center">${p.name} ${VER}</b><small style="color:var(--mut);font-size:12.5px">${p.title}</small>
        <div style="display:flex;gap:10px;margin-top:5px;font-size:12.5px;color:var(--ink2)"><span style="display:flex;gap:3px;align-items:center">${STAR}${p.rating}</span><span>${dist(p)} كم</span><span>يوصل خلال ~${p.eta} د</span></div></div>
        <div style="text-align:left"><span class="price" style="font-size:18px">${minPrice(p.cat)}</span><br><small style="color:var(--mut);font-size:11px">${JD} يبدأ من</small></div></div>
        <div style="display:flex;gap:8px;margin-top:12px"><span class="chip" style="background:${c.color}18;color:${c.color}">${I(c.icon)}${c.name}</span><span class="chip">${p.exp} سنوات خبرة</span>${p.online ? '' : '<span class="chip" style="background:#f1f1f1;color:#777">غير متاح الآن</span>'}</div>
        <div style="display:flex;gap:10px;margin-top:14px"><button class="btn ghost" style="flex:1" onclick="go('prov','${p.id}')">الملف الشخصي</button><button class="btn" style="flex:1.4" onclick="startBook('${p.id}')"><span class="shine"></span>${p.online ? 'اطلب الآن' : 'احجز موعد'}</button></div>
        <button class="btn block coral" style="margin-top:10px;height:46px" onclick="quickNearest()">${I('bolt')}أقرب مقدم خدمة متاح فوراً</button>`;
        bindRipples();
      }
    }
  };
};
function quickNearest() { const list = PROVIDERS.filter(p => p.online && (S.cat === 'all' || p.cat === S.cat)).sort((a, b) => km(HOME, a) - km(HOME, b)); startBook(list[0].id); }

/* ---------- patient: provider profile ---------- */
V.prov = id => {
  const p = provOf(id), c = catOf(p.cat), svcs = SERVICES.filter(s => s.cat === p.cat);
  return {
    cls: '', html: `<div class="cover">${img(p.img, 900, 800)}<div class="bar dark"><button class="iconBtn" onclick="back()">${I('back')}</button><div class="ms" style="display:flex;gap:8px"><button class="iconBtn" onclick="toast('تمت الإضافة للمفضلة','heart')">${I('heart')}</button><button class="iconBtn" onclick="toast('تم نسخ رابط الملف','share')">${I('share')}</button></div></div>
    <div class="info"><span class="chip" style="background:${p.online ? 'rgba(16,185,129,.9)' : 'rgba(0,0,0,.4)'};color:#fff;margin-bottom:8px">${p.online ? 'متاح الآن • يوصل خلال ~' + p.eta + ' د' : 'غير متاح الآن'}</span><h2>${p.name} ${VER}</h2><p>${p.title} • ${dist(p)} كم منك</p></div></div>
    <div class="stats">${[[p.rating, 'التقييم'], [p.reviews, 'مراجعة'], [p.exp + ' س', 'خبرة'], [p.visits, 'زيارة']].map((s, i) => `<div class="stat reveal" style="animation-delay:${i * .07}s"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}</div>
    <div style="height:14px"></div>
    <div class="card"><h5>${I('user')}نبذة</h5><p>${p.bio}</p><div class="badges" style="margin-top:12px"><span class="chip">${I('shield')}ترخيص مهني موثّق</span><span class="chip">${I('check')}فحص عدم محكومية</span><span class="chip">${I('globe')}${p.langs}</span></div></div>
    <div class="card"><h5>${I(c.icon)}الخدمات والأسعار</h5>${svcs.map(s => `<div class="svc"><div class="t">${s.name}<small>${I('clock', '').replace('class="ico ', 'style="width:12px;height:12px;vertical-align:-2px" class="ico ')} ${s.dur >= 60 ? (s.dur / 60) + ' ساعة' : s.dur + ' دقيقة'}</small></div><span class="price">${s.price} <small>${JD}${s.unit ? ' / ' + s.unit : ''}</small></span></div>`).join('')}</div>
    <div class="card"><h5>${I('map')}منطقة الخدمة</h5><div class="miniMap"><div class="lmap" id="pm"></div></div><p style="font-size:12.5px">يغطي ${p.area || 'الشميساني، العبدلي، جبل عمّان، اللويبدة'} ضمن نطاق 6 كم.</p></div>
    <div class="card"><h5>${STAR}آراء المرضى</h5>${REVIEWS.map(r => `<div class="rev"><div class="h"><b>${r.n}</b><span style="display:flex;gap:2px">${STAR.repeat(r.s)}</span></div><p>${r.t}</p><small style="color:var(--mut);font-size:11px">${r.d}</small></div>`).join('')}</div>
    <div style="height:70px"></div>
    <div class="sticky"><button class="iconBtn" onclick="go('chat','${p.id}')">${I('chat')}</button><button class="btn" style="flex:1" onclick="startBook('${p.id}')"><span class="shine"></span>${p.online ? 'اطلب زيارة الآن' : 'احجز موعد'} • من ${minPrice(p.cat)} ${JD}</button></div>`,
    after: () => { const m = mkMap('pm', p, 13, false, { dragging: false, scrollWheelZoom: false }); L.circle([p.lat, p.lng], { radius: 6000, color: c.color, fillOpacity: .08, weight: 1.5 }).addTo(m); L.marker([p.lat, p.lng], { icon: provIcon(p) }).addTo(m); }
  };
};

/* ---------- booking ---------- */
function startBook(pid) { const p = provOf(pid); S.b = { pid, step: 1, svcs: [SERVICES.find(s => s.cat === p.cat).id], when: p.online ? 'now' : 'later', day: 0, time: '17:00', fam: 'f1', pay: 'cash', fem: false, notes: '' }; go('book'); }
V.book = () => {
  const b = S.b, p = provOf(b.pid), svcs = SERVICES.filter(s => s.cat === p.cat), st = b.step;
  const total = b.svcs.reduce((a, id) => a + svcOf(id).price, 0), fee = 2, disc = 0;
  let body = '';
  if (st === 1) body = `<div class="sec" style="padding-top:12px"><h4>اختار الخدمة</h4><span class="note">ممكن تختار أكثر من خدمة</span></div><div class="list">${svcs.map(s => `<button class="opt ${b.svcs.includes(s.id) ? 'on' : ''}" onclick="togSvc('${s.id}')"><i class="rd"></i><div style="flex:1"><b>${s.name}</b><small>${s.dur >= 60 ? (s.dur / 60) + ' ساعة' : s.dur + ' دقيقة'}</small></div><span class="price">${s.price} <small>${JD}</small></span></button>`).join('')}</div>`;
  if (st === 2) {
    const dn = ['اليوم', 'غداً', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'], dd = new Date();
    body = `<div style="height:10px"></div><div class="seg"><button class="${b.when === 'now' ? 'on' : ''}" onclick="S.b.when='now';go('book',0,{replace:true})">${p.online ? 'الآن (خلال ~' + p.eta + ' د)' : 'الآن'}</button><button class="${b.when === 'later' ? 'on' : ''}" onclick="S.b.when='later';go('book',0,{replace:true})">جدولة موعد</button></div>
    ${b.when === 'now' ? `<div class="card" style="text-align:center"><div style="width:84px;height:84px;margin:6px auto 12px;border-radius:26px;background:var(--t1);display:grid;place-items:center;color:var(--t6)">${I('bolt').replace('class="ico', 'style="width:40px;height:40px" class="ico')}</div><b style="font-size:17px">زيارة فورية</b><p>${p.online ? `${p.name} ${p.female ? 'متاحة الآن وبتوصلك' : 'متاح الآن وبيوصلك'} خلال ~${p.eta} دقيقة تقريباً.` : 'بنبعت طلبك لأقرب مقدم خدمة متاح.'}</p></div>` :
        `<div class="days">${dn.map((d, i) => { const x = new Date(dd); x.setDate(dd.getDate() + i); return `<button class="day ${b.day === i ? 'on' : ''}" onclick="S.b.day=${i};go('book',0,{replace:true})">${d}<b>${x.getDate()}</b></button>`; }).join('')}</div>
        <div class="times">${['08:00', '09:30', '11:00', '12:30', '14:00', '15:30', '17:00', '18:30', '20:00', '21:30'].map((t, i) => `<button class="time ${b.time === t ? 'on' : ''} ${[1, 4].includes(i) && b.day === 0 ? 'x' : ''}" onclick="S.b.time='${t}';go('book',0,{replace:true})">${t}</button>`).join('')}</div>
        <div class="card" style="margin-top:14px"><div style="display:flex;align-items:center;gap:10px"><div style="flex:1"><b style="font-size:14px">تكرار الزيارة</b><p style="font-size:12px">مثلاً جلسة كل يوم أحد وأربعاء لمدة شهر</p></div><button class="toggle" onclick="this.classList.toggle('on')"></button></div></div>`}`;
  }
  if (st === 3) body = `<div class="sec" style="padding-top:12px"><h4>الزيارة لمين؟</h4><a onclick="toast('إضافة فرد من العائلة','plus')">+ إضافة</a></div><div class="list">${FAMILY.map(f => `<button class="opt ${b.fam === f.id ? 'on' : ''}" onclick="S.b.fam='${f.id}';go('book',0,{replace:true})"><i class="rd"></i><div style="flex:1"><b>${f.name}</b><small>${f.rel} • ${f.age} سنة${f.cond !== 'لا يوجد' ? ' • ' + f.cond : ''}</small></div><span class="chip" onclick="event.stopPropagation();go('medical','${f.id}')">${I('file')}الملف الطبي</span></button>`).join('')}</div>
    <div class="sec"><h4>العنوان</h4><a onclick="toast('تعديل العنوان على الخريطة','pin')">تعديل</a></div>
    <div class="card"><div class="miniMap"><div class="lmap" id="bm"></div></div><b style="font-size:14px">${I('home').replace('class="ico', 'style="width:16px;height:16px;vertical-align:-3px" class="ico')} البيت</b><p style="font-size:12.5px">${HOME.addr}</p></div>
    <div class="card"><h5>ملاحظات لمقدم الخدمة</h5><textarea class="ta" placeholder="مثلاً: الوالدة عندها جرح بالقدم من السكري، والجرس الثاني على اليمين" oninput="S.b.notes=this.value">${b.notes}</textarea>
    <button class="upl" style="margin-top:10px" onclick="attachRx(this)">${I('upload')}<span>إرفاق وصفة طبية أو تقرير أو صورة (اختياري)</span></button>
    <div style="display:flex;align-items:center;gap:10px;margin-top:14px"><div style="flex:1"><b style="font-size:14px">أفضّل مقدمة خدمة أنثى</b><p style="font-size:12px">بنراعي تفضيلك قدر الإمكان</p></div><button class="toggle ${b.fem ? 'on' : ''}" onclick="S.b.fem=!S.b.fem;this.classList.toggle('on')"></button></div></div>`;
  if (st === 4) body = `<div class="sec" style="padding-top:12px"><h4>طريقة الدفع</h4></div><div class="list">${PAYS.map(x => `<button class="opt ${b.pay === x.id ? 'on' : ''}" onclick="S.b.pay='${x.id}';go('book',0,{replace:true})"><i class="rd"></i><div class="im" style="width:42px;height:42px;border-radius:13px;background:var(--t1);display:grid;place-items:center;color:var(--t6)">${I(x.ico)}</div><div style="flex:1"><b>${x.name}</b><small>${x.sub}</small></div></button>`).join('')}</div>
    <div class="card sum"><h5>${I('file')}ملخص الطلب</h5><div class="row" style="box-shadow:none;padding:0 0 10px;margin:0"><div class="im" style="width:48px;height:48px">${img(p.img, 120, 120)}</div><div><b>${p.name}</b><small>${b.when === 'now' ? 'زيارة فورية' : 'موعد مجدول ' + b.time} • ${FAMILY.find(f => f.id === b.fam).name}</small></div></div>
    ${b.svcs.map(id => `<div class="ln"><span>${svcOf(id).name}</span><span>${svcOf(id).price} ${JD}</span></div>`).join('')}<div class="ln"><span>رسوم الزيارة المنزلية</span><span>${fee} ${JD}</span></div>
    <div class="ln" style="color:var(--ok)"><span>${I('tag').replace('class="ico', 'style="width:15px;height:15px;vertical-align:-3px" class="ico')} كود خصم</span><span onclick="toast('تم تطبيق الكود CARE20','tag')" style="cursor:pointer;font-weight:600">إضافة</span></div>
    <div class="ln tot"><span>الإجمالي</span><span>${total + fee - disc} ${JD}</span></div></div>
    <p class="note" style="padding:0 22px">بالضغط على تأكيد بيوصل الطلب لمقدم الخدمة، وتقدر تلغي مجاناً قبل ما يتحرك.</p>`;
  const titles = ['', 'الخدمة', 'الموعد', 'المريض والعنوان', 'الدفع والتأكيد'];
  return {
    html: `${bar('طلب زيارة • ' + titles[st], `<span class="chip">${st}/4</span>`)}<div class="steps">${[1, 2, 3, 4].map(i => `<i class="${i <= st ? 'on' : ''}"></i>`).join('')}</div>${body}<div style="height:40px"></div>
    <div class="sticky"><div style="flex:none"><small style="color:var(--mut);font-size:11px;display:block">الإجمالي</small><b class="price" style="font-size:19px">${total + (st === 4 ? fee : 0)} ${JD}</b></div><button class="btn" style="flex:1" onclick="${st < 4 ? `S.b.step++;go('book',0,{replace:true})` : `go('match')`}"><span class="shine"></span>${st < 4 ? 'متابعة' : 'تأكيد الطلب'}</button></div>`,
    after: () => { if (st === 3) { const m = mkMap('bm', HOME, 16, false, { dragging: false, scrollWheelZoom: false }); L.marker([HOME.lat, HOME.lng], { icon: homeIcon() }).addTo(m); } }
  };
};
function attachRx(b, t = 'تم إرفاق: وصفة الطبيب.jpg') { b.innerHTML = I('check') + '<span>' + t + '</span>'; b.classList.add('done'); toast('تم إرفاق الملف', 'file'); }
function togSvc(id) { const a = S.b.svcs; const i = a.indexOf(id); if (i > -1) { if (a.length > 1) a.splice(i, 1); } else a.push(id); go('book', 0, { replace: true }); }

/* ---------- matching ---------- */
V.match = () => {
  const p = provOf(S.b.pid), others = PROVIDERS.filter(x => x.cat === p.cat && x.id !== p.id).concat(PROVIDERS.filter(x => x.cat !== p.cat)).slice(0, 4);
  const pos = [[18, 22], [64, 14], [72, 62], [14, 66], [42, 78]];
  return {
    cls: 'match noPad', html: `<div class="radar">${[p, ...others].map((x, i) => `<div class="dot" id="d${i}" style="left:${pos[i][0]}%;top:${pos[i][1]}%">${img(x.img, 120, 120)}</div>`).join('')}<div class="ctr"><img src="img/wordmark.png" alt=""></div></div>
    <h3 id="mt">${S.b.when === 'now' ? 'بنوصل طلبك لأقرب مقدمي الخدمة…' : 'بنأكد موعدك مع مقدم الخدمة…'}</h3><p id="mp">${catOf(p.cat).name} • ${HOME.area}</p>
    <button class="btn light" style="margin-top:26px" onclick="back()">إلغاء الطلب</button>`,
    after: () => {
      [1, 2, 3, 4, 0].forEach((k, i) => later(() => $('#d' + k) && $('#d' + k).classList.add('on'), 500 + i * 450));
      later(() => { $('#mt').textContent = `${p.name} قبلت طلبك ✓`.replace('قبلت', p.female ? 'قبلت' : 'قبل'); $('#mp').textContent = S.b.when === 'now' ? `بيوصلك خلال ~${p.eta} دقيقة` : 'تم تأكيد الموعد'; $('#d0').style.transform = 'scale(1.5)'; $('#d0').style.boxShadow = '0 0 0 6px rgba(34,195,195,.5),0 0 40px #22c3c3'; }, 3300);
      later(() => { if (S.b.when === 'now') go('track', 0, { replace: true }); else { toast('تم تأكيد موعدك ✓'); reset('bookings'); } }, 5200);
    }
  };
};

/* ---------- tracking ---------- */
V.track = () => {
  const p = provOf(S.b.pid);
  return {
    cls: 'noPad trk', html: `<div class="mapWrap"><div class="lmap" id="tm"></div></div>
    <div class="bar dark" style="z-index:500"><button class="iconBtn" onclick="reset('home')">${I('back')}</button><div class="ms" style="display:flex;gap:8px"><button class="iconBtn" onclick="toast('تم إرسال رابط التتبع للعائلة','share')">${I('share')}</button><button class="iconBtn" style="color:var(--coral)" onclick="sosSheet()">${I('alert')}</button></div></div>
    <div class="sheet"><div class="grab"></div>
      <div class="eta"><div style="position:relative;z-index:2"><small id="etaL">بيوصل خلال</small><b id="eta">${p.eta} د</b></div><div style="position:relative;z-index:2;margin-inline-start:auto;text-align:left"><small>رمز الزيارة</small><b dir="ltr" style="font-size:20px;letter-spacing:3px;display:block">4 8 2 6</b></div></div>
      <div class="row" style="box-shadow:none;padding:0;margin:0"><div class="im" style="width:56px;height:56px">${img(p.img, 140, 140)}</div><div><b style="display:flex;gap:4px;align-items:center">${p.name} ${VER}</b><small>${p.title} • ${STAR.replace('class="ico star"', 'class="ico star" style="width:12px;height:12px;vertical-align:-1px"')} ${p.rating}</small></div><div class="end" style="display:flex;gap:8px"><button class="iconBtn" style="background:var(--t1);color:var(--t6)" onclick="go('chat','${p.id}')">${I('chat')}</button><button class="iconBtn" style="background:var(--t6);color:#fff" onclick="toast('جاري الاتصال بـ ${p.name}…','phone')">${I('phone')}</button></div></div>
      <div class="prog"><span class="fill" id="pf" style="width:0"></span>${['تم القبول', 'بالطريق', 'وصل', 'الزيارة'].map((t, i) => `<div class="${i < 2 ? 'on' : ''}" id="ps${i}"><i></i>${t}</div>`).join('')}</div>
      <button class="btn block ghost" id="tbtn" style="margin-top:14px;height:46px" onclick="toast('ممكن تلغي مجاناً قبل ما يتحرك مقدم الخدمة','clock')">تفاصيل الطلب</button></div>`,
    after: async () => {
      const m = mkMap('tm', { lat: (p.lat + HOME.lat) / 2 - .004, lng: (p.lng + HOME.lng) / 2 }, 14);
      L.marker([HOME.lat, HOME.lng], { icon: homeIcon() }).addTo(m);
      $('#pf').style.width = '28%';
      const pts = await getRoute(p, HOME); if (!maps.includes(m)) return;
      drawRoute(m, pts); m.fitBounds(L.latLngBounds(pts).pad(.35), { paddingBottomRight: [0, 260] });
      const car = L.marker(pts[0], { icon: carIcon(p), zIndexOffset: 900 }).addTo(m);
      let t = 0; const D = 22000, st = Date.now();
      const tick = every(() => {
        t = Math.min(1, (Date.now() - st) / D); car.setLatLng(alongRoute(pts, t));
        $('#eta') && ($('#eta').textContent = Math.max(1, Math.ceil(p.eta * (1 - t))) + ' د');
        if (t >= 1) {
          clearInterval(tick); $('#ps2').classList.add('on'); $('#pf').style.width = '56%'; $('#etaL').textContent = 'الحالة'; $('#eta').textContent = 'وصل ✓';
          toast(`${p.name} وصل${p.female ? 'ت' : ''} عند الباب`, 'home');
          later(() => { $('#ps3').classList.add('on'); $('#pf').style.width = '84%'; $('#eta').textContent = 'الزيارة جارية'; const btn = $('#tbtn'); btn.className = 'btn block'; btn.innerHTML = '<span class="shine"></span>إنهاء الزيارة (محاكاة)'; btn.onclick = () => go('done', 0, { replace: true }); bindRipples(); }, 2600);
        }
      }, 120);
    }
  };
};

/* ---------- visit done + rating ---------- */
V.done = () => {
  const p = provOf(S.b.pid);
  return {
    html: `<div class="done"><div class="chk">${I('check')}</div><h2 style="font-size:22px">تمت الزيارة بنجاح</h2><p class="note" style="margin-top:6px">الله يعطيكم الصحة والعافية 🤍</p></div>
    <div class="card" style="margin-top:-90px"><h5>${I('file')}تقرير الزيارة • ${FAMILY.find(f => f.id === S.b.fam).name}</h5><div class="vit">${[['ضغط الدم', '130/80'], ['السكر العشوائي', '162 mg/dL'], ['الحرارة', '36.8°'], ['النبض', '78 /د']].map(v => `<div><small>${v[0]}</small><b style="unicode-bidi:plaintext">${v[1]}</b></div>`).join('')}</div>
    <p style="margin-top:12px">تم تنظيف الجرح وتغيير الضماد. يُنصح بالمتابعة بعد يومين وقياس السكر صباحاً قبل الفطور.</p></div>
    <div class="card" style="text-align:center"><div style="width:72px;height:72px;border-radius:24px;overflow:hidden;margin:0 auto 8px">${img(p.img, 160, 160)}</div><b>كيف كانت الزيارة مع ${p.name}؟</b>
    <div class="stars" id="rs">${[1, 2, 3, 4, 5].map(n => `<button class="${n <= S.rating ? 'on' : ''}" onclick="S.rating=${n};$$('#rs button').forEach((b,i)=>b.classList.toggle('on',i<${n}))"><svg class="ico" viewBox="0 0 24 24">${P.star}</svg></button>`).join('')}</div>
    <div class="badges" style="justify-content:center">${['بالوقت', 'لطيف/ة مع المريض', 'محترف/ة', 'نظافة عالية', 'شرح واضح'].map(t => `<span class="chip" style="cursor:pointer" onclick="this.classList.toggle('on');this.style.background=this.classList.contains('on')?'var(--t7)':'';this.style.color=this.classList.contains('on')?'#fff':''">${t}</span>`).join('')}</div>
    <p style="margin:16px 0 8px;font-size:13px">إكرامية لمقدم الخدمة (اختياري)</p><div class="badges" style="justify-content:center">${['1', '2', '3', '5'].map(t => `<span class="chip" style="cursor:pointer;min-width:58px;justify-content:center" onclick="$$('.tipc').forEach(x=>{x.style.background='';x.style.color=''});this.style.background='var(--t7)';this.style.color='#fff'" class="tipc">${t} ${JD}</span>`).join('').replace(/class="chip"/g, 'class="chip tipc"')}</div></div>
    <div style="padding:0 18px"><button class="btn block" onclick="hearts();toast('شكراً لتقييمك 🤍','heart');later(()=>reset('home'),1800)"><span class="shine"></span>إرسال التقييم</button><button class="btn block ghost" style="margin-top:10px" onclick="startBook('${p.id}')">حجز زيارة متابعة</button></div>`,
    after: () => hearts(10)
  };
};

/* ---------- bookings ---------- */
V.bookings = (tab = 0) => ({
  html: `<div class="bar" style="position:relative"><h3>مواعيدي</h3><button class="iconBtn ms" onclick="reset('map')">${I('plus')}</button></div>
  <div class="tabsLine"><button class="${tab === 0 ? 'on' : ''}" onclick="go('bookings',0,{replace:true})">القادمة</button><button class="${tab === 1 ? 'on' : ''}" onclick="go('bookings',1,{replace:true})">السابقة</button><button class="${tab === 2 ? 'on' : ''}" onclick="go('bookings',2,{replace:true})">المتكررة</button></div>
  <div class="list">${(tab === 0 ? [['p5', 'جلسة علاج طبيعي', 'غداً • 5:00 م', 'الوالدة', 'live', 'مؤكد'], ['p9', 'سحب عينة دم من البيت', 'الخميس • 8:00 ص', 'الوالدة', 'wait', 'بانتظار التأكيد'], ['p6', 'مرافقة لموعد طبي', 'السبت • 10:30 ص', 'الوالدة', 'live', 'مؤكد']]
    : tab === 1 ? [['p1', 'تغيير على الجروح', 'الأحد الماضي', 'الوالدة', 'ok', 'مكتملة'], ['p2', 'كشف طبيب عام في البيت', '2 ديسمبر', 'عمر', 'ok', 'مكتملة'], ['p4', 'تركيب كانيولا ومحلول', '24 نوفمبر', 'الوالدة', 'cancel', 'ملغاة']]
      : [['p5', 'علاج طبيعي • أحد وأربعاء', '8 جلسات • باقي 5', 'الوالدة', 'sched', 'باقة شهرية'], ['p3', 'قياس الضغط والسكر • يومياً', 'كل يوم 9:00 ص', 'الوالدة', 'sched', 'متكرر']])
    .map((r, i) => { const p = provOf(r[0]); return `<button class="row reveal" style="animation-delay:${i * .06}s" onclick="go('prov','${p.id}')"><div class="im">${img(p.img, 140, 140)}</div><div><b>${r[1]}</b><small>${p.name} • ${r[2]}<br>للمريض: ${r[3]}</small></div><span class="st ${r[4]} end">${r[5]}</span></button>`; }).join('')}</div>`,
  nav: pNav('book')
});

/* ---------- chat ---------- */
V.chat = pid => {
  const p = provOf(pid || 'p1');
  return {
    cls: 'noPad', html: `${bar(`<span style="display:flex;align-items:center;gap:10px"><span style="width:40px;height:40px;border-radius:13px;overflow:hidden;display:block">${img(p.img, 100, 100)}</span><span><span style="font-size:15px;display:block">${p.name}</span><small style="font-size:11px;color:var(--ok);font-weight:400">متصل الآن</small></span></span>`, `<button class="iconBtn" onclick="toast('جاري الاتصال…','phone')">${I('phone')}</button>`)}
    <div class="chat" id="ch"><div class="msg them">مرحبا، أنا ${p.name} من مُرافقي 🌿 استلمت طلبكم وأنا جاي${p.female ? 'ة' : ''} بالطريق.<small>5:02 م</small></div>
    <div class="msg me">أهلين، الله يعطيك العافية. العمارة جنب صيدلية الشميساني، الطابق الثالث.<small>5:03 م</small></div>
    <div class="msg them">تمام، في جهاز سكر بالبيت ولا أجيب معي؟<small>5:03 م</small></div></div><div style="height:90px"></div>
    <div class="compose"><button class="iconBtn">${I('plus')}</button><input id="ci" placeholder="اكتب رسالتك…"><button class="iconBtn" style="background:var(--t6);color:#fff" onclick="sendMsg()">${I('send')}</button></div>`,
    after: () => $('#ci').addEventListener('keydown', e => e.key === 'Enter' && sendMsg())
  };
};
function sendMsg() {
  const i = $('#ci'), v = i.value.trim() || 'في جهاز بالبيت، شكراً 🙏'; i.value = ''; const c = $('#ch');
  c.insertAdjacentHTML('beforeend', `<div class="msg me">${v.replace(/</g, '&lt;')}<small>الآن</small></div><div class="msg them typing" id="ty"><i></i><i></i><i></i></div>`); $('#vw').scrollTop = 1e5;
  later(() => { $('#ty') && $('#ty').remove(); c.insertAdjacentHTML('beforeend', `<div class="msg them">تمام، بوصل خلال دقائق إن شاء الله 👍<small>الآن</small></div>`); $('#vw').scrollTop = 1e5; }, 1600);
}

/* ---------- profile + medical ---------- */
V.profile = () => ({
  html: `<div style="background:linear-gradient(160deg,#063d47,#0e7c86);color:#fff;padding:26px 18px 60px;border-radius:0 0 34px 34px;position:relative;overflow:hidden"><div style="display:flex;align-items:center;gap:14px;position:relative;z-index:2"><div class="av" style="width:64px;height:64px;border-radius:22px;background:rgba(255,255,255,.15);display:grid;place-items:center;font-size:26px;font-weight:700">ع</div><div><b style="font-size:19px">عمر ناصر</b><small style="display:block;color:#bfe8e9;direction:ltr;text-align:right">+962 79 123 4567</small></div><button class="iconBtn ms" onclick="toast('تعديل الملف الشخصي','edit')">${I('edit')}</button></div></div>
  <div class="stats" style="margin-top:-36px;grid-template-columns:repeat(3,1fr)">${[['12', 'زيارة'], ['2', 'أفراد العائلة'], ['14 ' + JD, 'رصيد المحفظة']].map(s => `<div class="stat"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}</div>
  <div class="sec"><h4>العائلة والملف الطبي</h4><a onclick="toast('إضافة فرد','plus')">+ إضافة</a></div>
  <div class="list">${FAMILY.map(f => `<button class="row" onclick="go('medical','${f.id}')"><div class="im">${f.img ? img(f.img, 140, 140) : I('user')}</div><div><b>${f.name}</b><small>${f.rel} • ${f.age} سنة</small></div><span class="end" style="color:var(--mut)">${I('chev')}</span></button>`).join('')}</div>
  <div class="sec"><h4>الإعدادات</h4></div><div class="list">${[['pin', 'عناويني', 'البيت، بيت الوالدة'], ['wallet', 'طرق الدفع والمحفظة', 'بطاقة •••• 4821، CliQ'], ['tag', 'العروض والأكواد', 'كود CARE20 فعّال'], ['bell', 'الإشعارات', 'تذكير بالمواعيد والأدوية'], ['globe', 'اللغة', 'العربية'], ['head', 'الدعم والمساعدة', 'متاح 24/7'], ['swap', 'تبديل الواجهة (للتجربة)', 'مقدم الخدمة / الإدارة']].map((r, i) => `<button class="row" onclick="${i === 6 ? "reset('roles')" : `toast('${r[1]}','${r[0]}')`}"><div class="im">${I(r[0])}</div><div><b>${r[1]}</b><small>${r[2]}</small></div><span class="end" style="color:var(--mut)">${I('chev')}</span></button>`).join('')}</div>`,
  nav: pNav('me')
});
V.medical = id => {
  const f = FAMILY.find(x => x.id === id);
  return {
    html: `${bar('الملف الطبي')}<div class="card" style="display:flex;gap:14px;align-items:center"><div style="width:70px;height:70px;border-radius:22px;overflow:hidden;background:var(--t1);display:grid;place-items:center;color:var(--t6)">${f.img ? img(f.img, 160, 160) : I('user')}</div><div><b style="font-size:17px">${f.name}</b><p style="font-size:12.5px">${f.rel} • ${f.age} سنة • فصيلة الدم O+</p></div></div>
    <div class="card"><h5>${I('heart')}المعلومات الصحية</h5>${[['الأمراض المزمنة', f.cond], ['الحساسية', f.allergy], ['الأدوية الحالية', f.meds], ['جهة الاتصال للطوارئ', 'عمر • الابن']].map(m => `<div class="medi">${I('check')}<div><small style="color:var(--mut);font-size:12px">${m[0]}</small><div>${m[1]}</div></div></div>`).join('')}</div>
    <div class="card"><h5>${I('chart')}قراءات السكر آخر 7 زيارات</h5><div class="bars" style="height:120px">${[180, 165, 172, 150, 158, 162, 141].map((v, i) => `<div><i style="height:${v / 2}px;animation-delay:${i * .06}s"></i>${v}</div>`).join('')}</div></div>
    <div class="card"><h5>${I('file')}التقارير والمرفقات</h5>${['تقرير زيارة التمريض – الأحد', 'نتيجة تحليل HbA1c', 'وصفة د. هبة المصري'].map(t => `<div class="svc"><div class="t">${t}<small>PDF</small></div><span style="color:var(--t6)">${I('upload')}</span></div>`).join('')}</div>`
  };
};

/* =========================================================== PROVIDER APP */
const ME = provOf('p1');
function toggleOnline() { S.online = !S.online; if (cur.name !== 'pvHome') reset('pvHome'); else go('pvHome', 0, { replace: true }); toast(S.online ? 'أنت متصل الآن وبتستقبل الطلبات' : 'أنت غير متصل', 'power'); }
V.pvHome = () => ({
  cls: 'pv', html: `<div class="hdr"><div class="av">${img(ME.img, 120, 120)}</div><div><small>${I('shield')}حساب موثّق</small><b style="color:#fff">أهلاً، سارة</b></div><button class="iconBtn ms" onclick="reset('roles')">${I('swap')}</button><button class="iconBtn">${I('bell')}<i class="badge"></i></button></div>
  <div class="onlineCard ${S.online ? 'live' : ''}"><div style="position:relative;z-index:2;display:flex;justify-content:space-between;align-items:flex-start"><div><small style="color:#a9d8da">${S.online ? 'أنت متصل الآن' : 'أنت غير متصل'}</small><b style="display:block;font-size:20px;color:#fff;margin-top:4px">${S.online ? 'بندوّرلك على طلبات قريبة…' : 'اتصل عشان تستقبل الطلبات'}</b></div>${S.online ? `<span class="chip" style="background:rgba(16,185,129,.2);color:#6ee7b7">● مباشر</span>` : ''}</div>
  <button class="bigSw ${S.online ? 'on' : ''}" onclick="toggleOnline()"><span class="k">${I('power')}</span>${S.online ? 'اسحب لإيقاف الاستقبال' : 'اسحب للاتصال واستقبال الطلبات'}</button></div>
  <div class="pvStats">${[['46 ' + JD, 'أرباح اليوم'], ['3', 'زيارات اليوم'], ['4.9 ★', 'تقييمك']].map(s => `<div><b>${s[0]}</b><small>${s[1]}</small></div>`).join('')}</div>
  <div class="sec"><h4>الطلب حواليك الآن</h4><span class="chip" style="background:rgba(255,107,94,.15);color:#ff9f95">${I('bolt')}طلب مرتفع</span></div>
  <div class="pvMap"><div class="lmap" id="vm"></div></div>
  <div class="sec"><h4>زيارات اليوم</h4><a onclick="reset('pvSched')" style="color:var(--t4)">الجدول</a></div>
  <div class="list">${[['تغيير على الجروح', 'أم عمر • الشميساني', '9:00 ص', 'ok', 'مكتملة'], ['قياس الضغط والسكر', 'جمال ر. • تلاع العلي', '12:30 م', 'ok', 'مكتملة'], ['حقنة وريدي', 'سهى ع. • الصويفية', '7:30 م', 'sched', 'قادمة']].map(r => `<div class="row"><div class="im">${I('syringe')}</div><div><b>${r[0]}</b><small>${r[1]} • ${r[2]}</small></div><span class="st ${r[3]} end">${r[4]}</span></div>`).join('')}</div>`,
  nav: vNav('home'),
  after: () => {
    const m = mkMap('vm', ME, 13, true, { dragging: false, scrollWheelZoom: false, attributionControl: true });
    [[31.985, 35.905, 900], [31.955, 35.92, 700], [31.965, 35.875, 600], [31.99, 35.88, 500]].forEach(h => L.circle([h[0], h[1]], { radius: h[2], color: '#ff6b5e', weight: 0, fillOpacity: .28 }).addTo(m));
    L.marker([ME.lat, ME.lng], { icon: carIcon(ME) }).addTo(m);
    if (S.online) later(showRequest, 2600);
  }
});
function showRequest() {
  if (cur.name !== 'pvHome' || !S.online) return;
  const R = 30; let left = R; const C = 2 * Math.PI * 32;
  const o = document.createElement('div'); o.className = 'req';
  o.innerHTML = `<div class="box"><div style="display:flex;gap:14px;align-items:center"><div class="ring"><svg viewBox="0 0 76 76"><circle class="bg" cx="38" cy="38" r="32"/><circle class="fg" id="rf" cx="38" cy="38" r="32" stroke-dasharray="${C}" stroke-dashoffset="0"/></svg><b id="rc">${R}</b></div>
  <div style="flex:1"><span class="st new">طلب جديد • فوري</span><b style="display:block;font-size:19px;margin-top:6px">تغيير على جرح + قياس السكر</b><small style="color:var(--mut)">ليلى منصور • 64 سنة • جبل الحسين</small></div></div>
  <div class="vit" style="margin:16px 0"><div><small>المسافة</small><b>2.1 كم • 8 د</b></div><div><small>أرباحك</small><b>${16} ${JD}</b></div></div>
  <div class="card" style="margin:0 0 14px;background:#f5fbfb;box-shadow:none"><p style="font-size:13px">📝 "جرح قدم سكري، الضماد آخر مرة قبل يومين. العمارة مقابل مخبز."</p><p style="font-size:12px;color:var(--mut);margin-top:6px">${I('file').replace('class="ico', 'style="width:14px;height:14px;vertical-align:-2px" class="ico')} مرفق: صورة الجرح، تقرير طبي</p></div>
  <div style="display:flex;gap:10px"><button class="btn ghost" style="flex:1" id="dec">رفض</button><button class="btn" style="flex:2" id="acc"><span class="shine"></span>قبول الطلب</button></div></div>`;
  APP.appendChild(o); bindRipples();
  const t = setInterval(() => { left--; const rc = $('#rc'); if (!rc) return clearInterval(t); rc.textContent = left; $('#rf').style.strokeDashoffset = C * (1 - left / R); if (left <= 0) { clearInterval(t); o.remove(); toast('انتهى وقت الطلب', 'clock'); } }, 1000); timers.push(t);
  $('#dec').onclick = () => { clearInterval(t); o.remove(); toast('تم رفض الطلب', 'x'); };
  $('#acc').onclick = () => { clearInterval(t); o.remove(); S.pvTrip = { step: 0 }; go('pvNav'); };
}
V.pvNav = () => {
  const dest = { lat: 31.9605, lng: 35.9208 }, st = S.pvTrip.step;
  const labels = ['وصلت عند المريض', 'ابدأ الزيارة', 'إنهاء الزيارة وتسجيل التقرير'];
  return {
    cls: 'pv noPad', html: `<div class="mapWrap"><div class="lmap" id="nm"></div></div>
    <div class="navCard"><span class="ar">${I('turn')}</span><div><b id="nd">بعد 350 م</b><small id="ns">انعطف يمين على شارع الملكة نور</small></div><div class="ms" style="text-align:left"><b id="ne" style="font-size:16px">8 د</b><small>2.1 كم</small></div></div>
    <div class="sheet" style="background:#fff;color:var(--ink)"><div class="grab"></div>
      <div class="row" style="box-shadow:none;padding:0;margin:0 0 12px"><div class="im">${I('user')}</div><div><b>ليلى منصور • 64 سنة</b><small>جبل الحسين، شارع خالد بن الوليد، عمارة 7</small></div><div class="end" style="display:flex;gap:8px"><button class="iconBtn" style="background:var(--t1);color:var(--t6)" onclick="toast('فتح المحادثة','chat')">${I('chat')}</button><button class="iconBtn" style="background:var(--t6);color:#fff" onclick="toast('جاري الاتصال…','phone')">${I('phone')}</button></div></div>
      <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap"><span class="chip">تغيير على جرح</span><span class="chip">قياس السكر</span><span class="chip" style="background:#fff3d6;color:#a16207">حساسية: لا يوجد</span></div>
      <button class="btn block" id="nb" onclick="pvStep()"><span class="shine"></span>${labels[st]}</button>
      <button class="btn block ghost" style="margin-top:8px;height:44px" onclick="toast('فتح الاتجاهات في خرائط جوجل','nav')">${I('nav')}فتح في خرائط جوجل</button></div>`,
    after: async () => {
      const m = mkMap('nm', ME, 15, true);
      L.marker([dest.lat, dest.lng], { icon: homeIcon() }).addTo(m);
      const pts = await getRoute(ME, dest); if (!maps.includes(m)) return;
      drawRoute(m, pts, true); m.fitBounds(L.latLngBounds(pts).pad(.3), { paddingTopLeft: [0, 90], paddingBottomRight: [0, 250] });
      const car = L.marker(pts[0], { icon: carIcon(ME), zIndexOffset: 900 }).addTo(m);
      const s0 = Date.now(), D = 16000; const steps = [['بعد 350 م', 'انعطف يمين على شارع الملكة نور'], ['بعد 600 م', 'استمر على شارع خالد بن الوليد'], ['بعد 120 م', 'الوجهة على يسارك'], ['وصلت', 'العمارة مقابل المخبز']];
      const tk = every(() => { const t = Math.min(1, (Date.now() - s0) / D); car.setLatLng(alongRoute(pts, t)); const k = Math.min(3, Math.floor(t * 4)); $('#nd').textContent = steps[k][0]; $('#ns').textContent = steps[k][1]; $('#ne').textContent = Math.max(0, Math.ceil(8 * (1 - t))) + ' د'; if (t >= 1) clearInterval(tk); }, 150);
    }
  };
};
function pvStep() {
  const s = ++S.pvTrip.step;
  if (s === 1) { toast('تم إشعار المريض بوصولك', 'home'); $('#nb').innerHTML = '<span class="shine"></span>ابدأ الزيارة'; return; }
  if (s === 2) { sheet(`<h3>رمز بدء الزيارة</h3><p class="note" style="margin:6px 0 4px">اطلب الرمز من المريض للتأكيد</p><div class="otp">${[4, 8, 2, 6].map(n => `<input maxlength="1" value="${n}">`).join('')}</div><button class="btn block" onclick="closeSheet();toast('بدأت الزيارة • المؤقت يعمل','clock');$('#nb').innerHTML='<span class=shine></span>إنهاء الزيارة وتسجيل التقرير'">تأكيد</button>`); return; }
  sheet(`<h3 style="margin-bottom:12px">تقرير الزيارة</h3><div class="vit">${[['ضغط الدم', '130/80'], ['السكر', '162'], ['الحرارة', '36.8'], ['النبض', '78']].map(v => `<div><small>${v[0]}</small><input class="inp" style="margin-top:6px;height:40px" value="${v[1]}"></div>`).join('')}</div>
  <div class="card" style="margin:12px 0;padding:12px">${['تنظيف الجرح وتغيير الضماد', 'قياس السكر', 'تثقيف العائلة عن العناية بالجرح'].map(t => `<div class="svc"><div class="t">${t}</div><span style="color:var(--ok)">${I('check')}</span></div>`).join('')}</div>
  <textarea class="ta" placeholder="ملاحظات للعائلة والطبيب">يُنصح بالمتابعة بعد يومين وقياس السكر صباحاً.</textarea>
  <button class="upl" style="margin:10px 0" onclick="attachRx(this,'تم إرفاق صورتين للجرح')">${I('upload')}<span>إرفاق صور قبل/بعد</span></button>
  <button class="btn block" onclick="closeSheet();hearts(8);toast('تم إنهاء الزيارة • +16 ${JD} لمحفظتك','wallet');later(()=>reset('pvHome'),1600)"><span class="shine"></span>إرسال التقرير وإنهاء الزيارة</button>`);
}
V.pvSched = () => ({
  cls: 'pv', html: `<div class="bar"><h3 style="color:#fff">جدولي</h3><button class="iconBtn ms" onclick="toast('تحديد أوقات التوفر','cal')">${I('gear')}</button></div>
  <div class="days" style="margin-bottom:14px">${['اليوم', 'غداً', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'].map((d, i) => `<button class="day ${i ? '' : 'on'}" style="${i ? 'background:rgba(255,255,255,.06);color:#8fb9bd' : ''}">${d}<b style="${i ? 'color:#fff' : ''}">${14 + i}</b></button>`).join('')}</div>
  <div class="list">${[['9:00 ص', 'تغيير على الجروح', 'أم عمر • الشميساني', 'ok', 'مكتملة'], ['12:30 م', 'قياس الضغط والسكر', 'جمال ر. • تلاع العلي', 'ok', 'مكتملة'], ['7:30 م', 'حقنة وريدي', 'سهى ع. • الصويفية', 'sched', 'قادمة'], ['9:00 م', 'ممرض مقيم (شفت ليلي)', 'أبو سامي • دابوق', 'wait', 'بانتظار تأكيدك']].map(r => `<div class="row"><div class="im" style="flex-direction:column;font-size:12px;font-weight:600">${r[0]}</div><div><b>${r[1]}</b><small>${r[2]}</small></div><span class="st ${r[3]} end">${r[4]}</span></div>`).join('')}</div>`,
  nav: vNav('sch')
});
V.pvEarn = () => ({
  cls: 'pv', html: `<div class="bar"><h3 style="color:#fff">أرباحي</h3></div>
  <div class="onlineCard live" style="margin-top:4px"><div style="position:relative;z-index:2"><small style="color:#c9f1f1">الرصيد المتاح للسحب</small><b style="display:block;font-size:34px;color:#fff;margin:4px 0">318.5 ${JD}</b><div style="display:flex;gap:8px;margin-top:10px"><button class="btn sm light" onclick="toast('تم طلب التحويل عبر CliQ','bolt')">${I('bolt')}سحب عبر CliQ</button><button class="btn sm light" onclick="toast('تحويل بنكي','card')">تحويل بنكي</button></div></div></div>
  <div class="card"><h5 style="color:#fff;justify-content:space-between">هذا الأسبوع <span style="color:var(--t4)">412 ${JD}</span></h5><div class="bars">${[['سبت', 52], ['أحد', 78], ['اثنين', 64], ['ثلاثاء', 90], ['أربعاء', 46], ['خميس', 82, 1], ['جمعة', 0]].map((d, i) => `<div class="${d[2] ? 'hi' : ''}"><i style="height:${d[1] * 1.3}px;animation-delay:${i * .07}s"></i>${d[0]}</div>`).join('')}</div></div>
  <div class="sec"><h4>آخر العمليات</h4></div><div class="list">${[['تغيير على الجروح', 'أم عمر', '+10.2'], ['قياس الضغط والسكر', 'جمال ر.', '+5.1'], ['سحب عبر CliQ', 'تحويل للبنك', '-200'], ['ممرض مقيم 12 ساعة', 'سهى ع.', '+38.2']].map(r => `<div class="row"><div class="im">${I(r[2][0] === '-' ? 'bolt' : 'wallet')}</div><div><b>${r[0]}</b><small>${r[1]} • بعد خصم عمولة التطبيق</small></div><b class="end" style="color:${r[2][0] === '-' ? '#ff9f95' : '#6ee7b7'}">${r[2]}</b></div>`).join('')}</div>`,
  nav: vNav('earn')
});
V.pvProfile = () => ({
  cls: 'pv', html: `<div class="hdr"><div class="av" style="width:64px;height:64px;border-radius:22px">${img(ME.img, 160, 160)}</div><div><b style="color:#fff;font-size:18px;display:flex;gap:5px;align-items:center">${ME.name} ${VER}</b><small>${ME.title} • ${STAR}${ME.rating}</small></div><button class="iconBtn ms" onclick="reset('roles')">${I('swap')}</button></div>
  <div class="card" style="margin-top:12px"><h5 style="color:#fff">${I('shield')}الوثائق والتحقق</h5>${[['ترخيص مزاولة المهنة', 'ok', 'معتمد'], ['الهوية الشخصية', 'ok', 'معتمد'], ['شهادة عدم محكومية', 'ok', 'معتمد'], ['شهادة الإنعاش القلبي BLS', 'wait', 'تنتهي بعد 20 يوم']].map(d => `<div class="docRow">${I('file')}<span style="flex:1">${d[0]}</span><span class="st ${d[1]}">${d[2]}</span></div>`).join('')}</div>
  <div class="card"><h5 style="color:#fff">${I('syringe')}خدماتي وأسعاري</h5>${SERVICES.filter(s => s.cat === 'nurse').map((s, i) => `<div class="docRow"><span style="flex:1">${s.name}</span><span style="color:var(--t4);font-weight:600">${s.price} ${JD}</span><button class="toggle ${i < 5 ? 'on' : ''}" onclick="this.classList.toggle('on')"></button></div>`).join('')}</div>
  <div class="card"><h5 style="color:#fff">${I('map')}نطاق الخدمة: <span id="rv" style="color:var(--t4)">6 كم</span></h5><input type="range" class="rangeV" min="2" max="20" value="6" oninput="$('#rv').textContent=this.value+' كم'"><p style="font-size:12px;margin-top:6px">بتوصلك الطلبات ضمن هذا النطاق من موقعك.</p></div>
  <div class="card"><h5 style="color:#fff">${I('cal')}أيام التوفر</h5><div class="badges">${['سبت', 'أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة'].map((d, i) => `<span class="chip" style="cursor:pointer;${i < 6 ? 'background:var(--t6);color:#fff' : 'background:rgba(255,255,255,.08);color:#8fb9bd'}" onclick="this.style.background=this.style.background.includes('255')?'var(--t6)':'rgba(255,255,255,.08)'">${d}</span>`).join('')}</div></div>`,
  nav: vNav('me')
});

/* =========================================================== ADMIN */
V.admin = () => {
  const t = S.admTab, tabs = [['dash', 'chart', 'الرئيسية'], ['prov', 'users', 'مقدمو الخدمة'], ['orders', 'list', 'الطلبات'], ['svc', 'tag', 'الخدمات والأسعار'], ['notif', 'bell', 'الإشعارات'], ['set', 'gear', 'الإعدادات']];
  let body = '';
  if (t === 'dash') body = `<div class="kpis">${[['chart', '#0e7c86', '128', 'طلبات اليوم', '+18%'], ['users', '#6366f1', '64', 'مقدم خدمة متصل', '+6'], ['wallet', '#f59e0b', '2,940 ' + JD, 'إيرادات اليوم', '+12%'], ['star', '#e11d48', '4.86', 'متوسط التقييم', '+0.04']].map((k, i) => `<div class="kpi reveal" style="animation-delay:${i * .07}s"><span class="tr" dir="ltr">${k[4]}</span><div class="ki" style="background:${k[1]}18;color:${k[1]}">${I(k[0])}</div><b>${k[2]}</b><small>${k[3]}</small></div>`).join('')}</div>
  <div class="admGrid"><div class="panel"><h5>الخريطة الحية <span class="chip" style="background:#e9fbf3;color:#047857">● ${PROVIDERS.filter(p => p.online).length} متصل • 2 زيارة جارية</span></h5><div class="admMap"><div class="lmap" id="am"></div></div></div>
  <div class="panel"><h5>الطلبات حسب الخدمة</h5><div class="donut"><svg viewBox="0 0 120 120">${(() => { const d = [[38, '#0ea5a4'], [22, '#6366f1'], [18, '#f59e0b'], [14, '#0284c7'], [8, '#e11d48']]; let o = 0; const c = 2 * Math.PI * 48; return d.map(x => { const s = `<circle cx="60" cy="60" r="48" stroke="${x[1]}" stroke-dasharray="${c * x[0] / 100} ${c}" stroke-dashoffset="${-c * o / 100}"/>`; o += x[0]; return s; }).join(''); })()}</svg><div class="lg">${CATS.map((c, i) => `<span><i style="background:${c.color}"></i>${c.short} • ${[38, 22, 18, 14, 8][i]}%</span>`).join('')}</div></div>
  <h5 style="margin-top:16px">الطلبات آخر 7 أيام</h5><div class="bars">${[96, 110, 88, 124, 131, 102, 128].map((v, i) => `<div class="${i === 6 ? 'hi' : ''}"><i style="height:${v * .9}px;animation-delay:${i * .06}s"></i>${['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'][i]}</div>`).join('')}</div></div></div>
  <div class="panel"><h5>آخر الطلبات <a style="color:var(--t6);font-size:13px;cursor:pointer" onclick="S.admTab='orders';go('admin',0,{replace:true})">عرض الكل</a></h5>${ordRows(ORDERS.slice(0, 4))}</div>`;
  if (t === 'prov') body = `<div class="panel"><h5>بانتظار الاعتماد <span class="st wait">${PENDING.length} طلبات</span></h5>${PENDING.map(n => `<div class="pend" id="${n.id}"><div class="h">${img(n.img, 140, 140)}<div style="flex:1"><b>${n.name}</b><small style="display:block;color:var(--mut);font-size:12px">${n.title} • ${n.exp} سنوات • ${n.area}</small></div><span class="chip" style="background:${catOf(n.cat).color}18;color:${catOf(n.cat).color}">${catOf(n.cat).short}</span></div>
    <div class="docs">${n.docs.map((d, i) => `<span>${I(n.ok[i] ? 'check' : 'clock')}${d}</span>`).join('')}</div>
    <div style="display:flex;gap:8px"><button class="btn sm ghost" style="flex:1" onclick="rejectProv('${n.id}')">رفض مع السبب</button><button class="btn sm" style="flex:1.4" onclick="$('#${n.id}').outerHTML='<div class=&quot;pend&quot; style=&quot;background:#ecfdf5;color:#047857;text-align:center&quot;>✓ تم اعتماد ${n.name} وإرسال إشعار له</div>';toast('تم اعتماد مقدم الخدمة')">اعتماد</button></div></div>`).join('')}</div>
    <div class="panel"><h5>مقدمو الخدمة النشطون <span class="chip">${PROVIDERS.length}</span></h5><div style="overflow-x:auto"><table class="tbl"><tr><th>الاسم</th><th>الخدمة</th><th>التقييم</th><th>الحالة</th><th>تفعيل</th></tr>${PROVIDERS.map(p => `<tr><td><div style="display:flex;gap:8px;align-items:center;white-space:nowrap"><span style="width:34px;height:34px;border-radius:11px;overflow:hidden;display:block;flex:none">${img(p.img, 90, 90)}</span>${p.name}</div></td><td style="white-space:nowrap">${catOf(p.cat).short}</td><td>★ ${p.rating}</td><td><span class="st ${p.online ? 'ok' : 'cancel'}">${p.online ? 'متصل' : 'غير متصل'}</span></td><td><button class="toggle on" onclick="this.classList.toggle('on');toast(this.classList.contains('on')?'تم تفعيل الحساب':'تم إيقاف الحساب مؤقتاً','user')"></button></td></tr>`).join('')}</table></div></div>`;
  if (t === 'orders') { const f = S.ordF, L2 = { all: 'الكل', new: 'جديدة', live: 'جارية', sched: 'مجدولة', done: 'مكتملة', cancel: 'ملغاة' }; body = `<div class="panel"><div class="chips" style="padding:0 0 12px">${Object.keys(L2).map(k => `<span class="chip ${f === k ? 'on' : ''}" onclick="S.ordF='${k}';go('admin',0,{replace:true})">${L2[k]}</span>`).join('')}</div>${ordRows(ORDERS.filter(o => f === 'all' || o.st === f))}</div>`; }
  if (t === 'svc') body = `<div class="panel"><h5>الأقسام</h5><div class="badges">${CATS.map(c => `<span class="chip" style="background:${c.color}18;color:${c.color}">${I(c.icon)}${c.name}</span>`).join('')}<span class="chip" style="cursor:pointer" onclick="toast('إضافة قسم جديد','plus')">${I('plus')}قسم جديد</span></div></div>
    <div class="panel"><h5>الخدمات والأسعار والعمولة <button class="btn xs" onclick="toast('تم حفظ الأسعار وتحديثها في التطبيق')">حفظ</button></h5><div style="overflow-x:auto"><table class="tbl"><tr><th>الخدمة</th><th>السعر (${JD})</th><th>العمولة %</th><th>فعّالة</th></tr>${SERVICES.map((s, i) => `<tr><td style="min-width:160px"><b style="font-weight:500">${s.name}</b><small style="display:block;color:var(--mut);font-size:11px">${catOf(s.cat).short}</small></td><td><input value="${s.price}" inputmode="decimal"></td><td><input value="${[15, 15, 15, 15, 15, 12, 18, 18, 18, 12, 12, 15, 15, 15, 20, 20][i]}"></td><td><button class="toggle on" onclick="this.classList.toggle('on')"></button></td></tr>`).join('')}</table></div></div>`;
  if (t === 'notif') body = `<div class="panel"><h5>إرسال إشعار</h5><div class="seg" style="margin:0 0 12px"><button class="on" onclick="this.classList.add('on');this.nextElementSibling.classList.remove('on')">للمرضى</button><button onclick="this.classList.add('on');this.previousElementSibling.classList.remove('on')">لمقدمي الخدمة</button></div>
    <input class="inp" value="خصم 20% على أول زيارة تحاليل منزلية 🩸"><textarea class="ta" style="margin-top:10px">استخدم الكود CARE20 وخلي فني المختبر يجيك لحد البيت. العرض لنهاية الشهر.</textarea>
    <div class="badges" style="margin:10px 0">${['كل عمّان', 'الشميساني', 'خلدا', 'عبدون', 'الزرقاء'].map((z, i) => `<span class="chip" style="${i ? '' : 'background:var(--t7);color:#fff'}">${z}</span>`).join('')}</div><button class="btn block" onclick="toast('تم إرسال الإشعار لـ 4,812 مستخدم','send')">${I('send')}إرسال الآن</button></div>
    <div class="panel"><h5>آخر الإشعارات</h5>${['تذكير: موعدك بكرا مع أخصائي العلاج الطبيعي', 'متوفر الآن: خدمة المرافقة الليلية', 'تحديث: الدفع عبر CliQ صار متاح'].map(n => `<div class="svc"><div class="t">${n}<small>أُرسل لـ 4,200 مستخدم • نسبة الفتح 41%</small></div></div>`).join('')}</div>`;
  if (t === 'set') body = `<div class="panel"><h5>إعدادات التشغيل</h5>${[['العمولة الافتراضية', '15 %'], ['رسوم الزيارة المنزلية', '2 ' + JD], ['نطاق البحث عن مقدم خدمة', '6 كم'], ['مهلة قبول الطلب', '30 ثانية'], ['رقم الطوارئ المعروض', '911'], ['رقم دعم العملاء', '+962 6 000 0000']].map(s => `<div class="svc"><div class="t">${s[0]}</div><input class="inp" style="width:130px;height:40px;text-align:center" value="${s[1]}"></div>`).join('')}</div>
    <div class="panel"><h5>مناطق الخدمة</h5><div class="badges">${['عمّان', 'الزرقاء', 'إربد', 'السلط', 'مادبا', 'العقبة'].map((z, i) => `<span class="chip" style="${i < 3 ? 'background:var(--t7);color:#fff' : ''}">${z}</span>`).join('')}</div></div>
    <div class="panel"><h5>طرق الدفع</h5>${PAYS.map(x => `<div class="svc"><div class="t">${x.name}<small>${x.sub}</small></div><button class="toggle on" onclick="this.classList.toggle('on')"></button></div>`).join('')}</div>`;
  return {
    cls: 'adm', html: `<div class="admTop"><div style="display:flex;align-items:center;gap:12px;position:relative;z-index:2"><img class="wm" src="img/wordmark-white.png" alt=""><div><b style="font-size:16px">لوحة الإدارة</b><small style="display:block;color:#a9d8da;font-size:12px">آخر تحديث: الآن</small></div><button class="iconBtn ms" style="background:rgba(255,255,255,.1);color:#fff" onclick="reset('roles')">${I('swap')}</button></div>
    <div class="admTabs">${tabs.map(x => `<button class="${t === x[0] ? 'on' : ''}" onclick="S.admTab='${x[0]}';go('admin',0,{replace:true})">${I(x[1])}${x[2]}</button>`).join('')}</div></div><div class="admBody">${body}</div>`,
    after: () => {
      if (t !== 'dash') return;
      const m = mkMap('am', { lat: 31.972, lng: 35.9 }, 13, true, { scrollWheelZoom: false });
      PROVIDERS.forEach(p => L.marker([p.lat, p.lng], { icon: provIcon(p) }).addTo(m));
      [[provOf('p1'), { lat: 31.9605, lng: 35.9208 }], [provOf('p5'), HOME]].forEach(async ([a, b]) => { const pts = await getRoute(a, b); if (maps.includes(m)) drawRoute(m, pts, true); });
    }
  };
};
const stL = { live: 'جارية', new: 'جديدة', sched: 'مجدولة', done: 'مكتملة', cancel: 'ملغاة' };
function ordRows(list) { return list.length ? list.map(o => `<button class="row" style="box-shadow:none;border:1px solid var(--line)" onclick="ordDetail('${o.id}')"><div class="im" style="font-size:11px;font-weight:600;width:52px;height:52px">${I(o.st === 'live' ? 'nav' : o.st === 'new' ? 'bell' : 'file')}</div><div><b>${o.svc}</b><small>${o.id} • ${o.pat} • ${o.area}<br>${o.prov} • ${o.t}</small></div><div class="end"><span class="st ${o.st}">${stL[o.st]}</span><b class="price" style="display:block;margin-top:6px;font-size:13px">${o.price} ${JD}</b></div></button>`).join('') : '<div class="empty">لا توجد طلبات</div>'; }
function ordDetail(id) {
  const o = ORDERS.find(x => x.id === id);
  sheet(`<h3>${o.svc}</h3><p class="note">${o.id} • ${o.pat} • ${o.area}</p><div class="card" style="margin:14px 0">${['تم إنشاء الطلب', 'قبول مقدم الخدمة', 'بالطريق', 'بدء الزيارة', 'تقرير الزيارة'].map((s, i) => `<div class="medi" style="opacity:${o.st === 'done' || (o.st === 'live' && i < 3) || i === 0 ? 1 : .35}">${I('check')}<div>${s}</div></div>`).join('')}</div>
  ${o.st === 'new' ? `<h5 style="margin-bottom:8px">تعيين مقدم خدمة يدوياً</h5>${PROVIDERS.filter(p => p.cat === 'doctor').map(p => `<button class="row" onclick="closeSheet();toast('تم تعيين ${p.name} للطلب')"><div class="im">${img(p.img, 120, 120)}</div><div><b>${p.name}</b><small>${dist(p)} كم • ★ ${p.rating}</small></div><span class="end chip">تعيين</span></button>`).join('')}` : `<div style="display:flex;gap:8px"><button class="btn ghost" style="flex:1" onclick="closeSheet();toast('تم التواصل مع المريض','phone')">اتصال بالمريض</button><button class="btn" style="flex:1" onclick="closeSheet();toast('تم استرجاع المبلغ للمحفظة','wallet')">استرجاع</button></div>`}`);
}
function rejectProv(id) {
  sheet(`<h3>سبب الرفض</h3><p class="note" style="margin:6px 0 12px">بيوصل السبب لمقدم الخدمة عشان يعدّل طلبه</p>${['وثيقة ناقصة أو غير واضحة', 'الترخيص منتهي', 'شهادة عدم المحكومية غير مرفقة', 'سبب آخر'].map((r, i) => `<button class="opt ${i ? '' : 'on'}" onclick="$$('.ov .opt').forEach(x=>x.classList.remove('on'));this.classList.add('on')"><i class="rd"></i><b>${r}</b></button>`).join('')}<button class="btn block coral" style="margin-top:6px" onclick="closeSheet();$('#${id}').remove();toast('تم رفض الطلب وإرسال السبب','x')">تأكيد الرفض</button>`);
}

/* ---------- boot ---------- */
go('splash');
