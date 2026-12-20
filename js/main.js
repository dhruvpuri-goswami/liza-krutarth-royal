{
/* ---------- Royal Velvet look ---------- */
const THEME = {
  line: '#e9cf8a', line2: '#c9a14a',
  mandalaLight: { stroke: '#a57b2b', fillC: '#c9a14a' }, mandalaDark: { stroke: '#e9cf8a', fillC: '#e9cf8a' },
  petals: [['#b81d3f', '#f06a86'], ['#d94a6a', '#ffb3c1'], ['#e8891c', '#ffc94d'], ['#f2b705', '#fff0a0'], ['#f4efe6', '#ffffff']],
  dust: '#f3dc9a', particles: 'petals',
};
const frameD = () => Art.archD;
/* ========================================================= */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const enc = encodeURIComponent;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const IST = s => new Date(s + ':00+05:30');
const stamp = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const fmtTime = s => { let [h, m] = s.slice(11).split(':').map(Number); const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return `${h}:${String(m).padStart(2, '0')} ${ap}`; };
const fmtDay = s => IST(s).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Asia/Kolkata' });
const mapDir = v => v.mapLink || `https://www.google.com/maps/dir/?api=1&destination=${enc(v.query)}`;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const G = window.gsap, ST = window.ScrollTrigger;
if (G && ST) G.registerPlugin(ST);
if (G) G.globalTimeline.timeScale(1.3);
const body = document.body;
const buzz = p => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { /* not supported */ } };
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- which invitation: this script serves two pages ----------
   index.html           the wedding only (made from family/index.html by tools/make-wedding-page.py)
   family/index.html    the full invitation, with every celebration */
const ROOT = document.documentElement.dataset.root || '';           // '../' on the family page: where img/ and assets/ live
const ONLY_WEDDING = document.documentElement.dataset.only === 'wedding';
const EV = ONLY_WEDDING ? EVENTS.filter(e => e.main) : EVENTS;      // the celebrations shown to this guest
const VEN = ONLY_WEDDING
  ? Object.fromEntries(Object.entries(VENUES).filter(([id]) => EV.some(e => e.venue === id)).map(([id, v]) => [id, { ...v, forText: 'The wedding' }]))
  : VENUES;
const atRoot = f => /^(?:[a-z][a-z0-9+.-]*:|\/)/i.test(f) ? f : ROOT + f;   // a file path given from the site's main folder
if (ONLY_WEDDING) {
  body.classList.add('only-wedding');
  const put = (sel, html) => $$(sel).forEach(el => { el.innerHTML = html; });
  put('a[href="#celebrations"]', 'The wedding');
  put('a[href="#venues"]', 'Venue');
  put('.cel-head .label', 'The auspicious evening');
  put('#cel-h', 'The <em>wedding</em>');
  put('.cel-sub', 'Seven pheras around the sacred fire, and a lifetime together.');
  put('#ven-h', 'The <em>venue</em>');
  put('#icsAll', 'Save to calendar (.ics)');
}

/* ---------- artwork ---------- */
const ML = THEME.mandalaLight, MD = THEME.mandalaDark;
const MANDALA = {
  '.ld-art': { ...MD, sw: .7, rings: 12 },
  '.inner-halo': { ...MD, sw: .4 },
  '.menu-art': { ...MD, sw: .35 },
  '.b-mark': { ...ML, sw: .55 },
  '.hero-mandala': { ...ML, sw: .32 },
  '.h-mark': { ...ML, sw: 1.4, rings: 9 },
  '.sec-mark': { ...ML, sw: 1, rings: 12 },
  '.aw-art': { ...MD, sw: .4 },
};
Object.entries(MANDALA).forEach(([sel, o]) => $$(sel).forEach(el => { el.innerHTML = Art.mandala(o); }));

const PF = Art.archD, oval = false;
const archMask = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" preserveAspectRatio="none"><path d="${PF(0, 300, 150, 150, 400)}"/></svg>`;
document.documentElement.style.setProperty('--arch-mask', `url("data:image/svg+xml,${enc(archMask)}")`);
const archLines = () => `<svg class="aw-line" viewBox="0 0 300 400" preserveAspectRatio="none" aria-hidden="true"><g fill="none" vector-effect="non-scaling-stroke">
  <path d="${PF(-9, 309, 152, 160, oval ? 409 : 400, false)}" stroke="${THEME.line2}" stroke-width="1" vector-effect="non-scaling-stroke"/>
  <path d="${PF(0, 300, 150, 150, 400, false)}" stroke="${THEME.line}" stroke-width="2" vector-effect="non-scaling-stroke"/></g></svg>`;

/* ---------- personal greeting ---------- */
const params = new URLSearchParams(location.search);
const guest = (params.get('to') || params.get('guest') || '').trim().slice(0, 60);
$('.guest-hand').textContent = guest || CONFIG.defaultGuest;
if (guest) {
  document.title = `${guest}, you're invited · Liza & Krutarth`;
  const p = document.createElement('p'); p.className = 'h-place h-guest'; $('#home').classList.add('has-guest');
  p.textContent = `Dear ${guest}, your presence is our blessing`; $('#heroContent').appendChild(p);
}

/* ---------- jharokha frame (redrawn to every screen) ---------- */
const hero = $('#home'), jh = $('#jharokha');
let zoomOrigin = '50% 40%';
function lampsHTML(W, H, x0) {
  if (x0 <= 130) return '';
  return [x0 / 2, W - x0 / 2].map((x, i) => {
    const L = H * .3;
    return `<svg class="lamp-el" style="left:${x - 50}px;width:100px;height:${L + 70}px;animation-delay:${-i * 2.3}s" viewBox="-50 0 100 ${L + 70}">
      <path d="M0 0V${L}" stroke="#c9a14a" stroke-width="1.2" stroke-dasharray="3 3"/>
      <g transform="translate(0 ${L})"><circle cy="34" r="46" fill="url(#lg${i})"/><path d="M-16 0h32l-6 10h-20z" fill="#c9a14a"/>
      <path d="M-20 10h40c-2 22-10 34-20 40-10-6-18-18-20-40z" fill="url(#brass${i})"/><path d="M-12 14h24M-9 24h18M-6 34h12" stroke="#22040c" stroke-opacity=".5"/><circle cy="56" r="4" fill="#e9cf8a"/></g>
      <defs><linearGradient id="brass${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e2a6"/><stop offset=".5" stop-color="#c99a45"/><stop offset="1" stop-color="#7a5a1e"/></linearGradient>
      <radialGradient id="lg${i}"><stop offset="0" stop-color="#ffd27a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs></svg>`;
  }).join('');
}
const jhOrn = $('#jhOrn');
function drawJharokha() {
  const W = hero.clientWidth, H = hero.clientHeight;
  const top = Math.max(84, H * .1);
  const w = Math.min(W * .9, H * .8, 780), head = Math.min(w * .58, H * .34);
  const x0 = (W - w) / 2, x1 = x0 + w, cx = W / 2, ys = top + head, yb = H + 4;
  const A = (a, b, c, d, cl) => Art.archD(a, b, c, d, yb, cl);
  const rose = Math.min(head * .2, 64), ry = top + head * .3, rx = w * .44;
  const rosettes = rx * 2 + rose * 2 < W ? [cx - rx - rose * .2, cx + rx + rose * .2].map(x => `<svg x="${x - rose}" y="${ry - rose}" width="${rose * 2}" height="${rose * 2}" viewBox="-100 -100 200 200" opacity=".8">${Art.mandala({ stroke: '#e2c27a', fillC: '#e2c27a', sw: .7, rings: 12 }).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`).join('') : '';
  jh.setAttribute('viewBox', `0 0 ${W} ${H}`);
  jh.innerHTML = `<defs>
      <radialGradient id="vel" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="#7c1d31"/><stop offset=".55" stop-color="#4a0d19"/><stop offset="1" stop-color="#22040c"/></radialGradient>
      <pattern id="dam" width="96" height="96" patternUnits="userSpaceOnUse"><g fill="none" stroke="#e2c27a" stroke-opacity=".12"><path d="M48 14c9 9 9 25 0 34c-9-9-9-25 0-34zM48 82c9-9 9-25 0-34c-9 9-9 25 0 34zM14 48c9-9 25-9 34 0c-9 9-25 9-34 0zM82 48c-9-9-25-9-34 0c9 9 25 9 34 0z"/><circle cx="48" cy="48" r="3"/></g></pattern></defs>
    <path d="M0 0H${W}V${H}H0Z${A(x0, x1, ys, head, true)}" fill="url(#vel)" fill-rule="evenodd"/>
    <path d="M0 0H${W}V${H}H0Z${A(x0, x1, ys, head, true)}" fill="url(#dam)" fill-rule="evenodd"/>
    <path d="${A(x0 - 2, x1 + 2, ys, head + 2, false)}" fill="none" stroke="#22040c" stroke-opacity=".5" stroke-width="10"/>
    <g fill="none" stroke-linecap="round">
      <path d="${A(x0, x1, ys, head, false)}" stroke="#e9cf8a" stroke-width="2.2"/>
      <path d="${A(x0 + 9, x1 - 9, ys + 4, head - 7, false)}" stroke="#c9a14a" stroke-width="1"/>
      <path d="${A(x0 + 17, x1 - 17, ys + 8, head - 13, false)}" stroke="#c9a14a" stroke-width="1.6" stroke-dasharray=".1 7"/>
      <path d="M${x0 - 14} ${yb}V${ys}M${x1 + 14} ${yb}V${ys}" stroke="#c9a14a" stroke-opacity=".6"/>
    </g>
    <g transform="translate(${cx} ${ys - head - 10})" fill="#e9cf8a"><path d="M0 -26c6 6 6 14 0 18c-6-4-6-12 0-18z"/><circle cy="-4" r="4"/><path d="M-10 0h20l-3 6h-14z"/></g>
    ${rosettes}`;
  jhOrn.innerHTML = lampsHTML(W, H, x0);
  const hc = $('#heroContent').style;
  hc.setProperty('--hl', `${x0 + w * .08}px`); hc.setProperty('--hr', `${W - x1 + w * .08}px`);
  hc.setProperty('--ht', `${ys - head * .66}px`); hc.setProperty('--hb', `${Math.max(56, H * .08)}px`);
  zoomOrigin = `${cx}px ${ys - head * .1}px`;
  if (G) G.set([jh, jhOrn], { transformOrigin: zoomOrigin });
}
drawJharokha();

/* ---------- save the date calendar ---------- */
(() => {
  const first = new Date(2027, 0, 1).getDay(); // Friday
  const cells = ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => `<span class="wd">${d}</span>`).concat(Array(first).fill('<span></span>'));
  for (let d = 1; d <= 31; d++) {
    const cls = d === 31 ? 'd wed' : !ONLY_WEDDING && (d === 29 || d === 30) ? 'd ev' : 'd';
    cells.push(`<span class="${cls}">${d}${d === 31 ? '<svg viewBox="0 0 100 100" aria-hidden="true"><path pathLength="1" d="M74 18C58 4 20 8 11 36C2 64 30 94 62 88C90 82 98 50 84 28C77 17 63 12 49 14"/></svg>' : ''}</span>`);
  }
  $('#cal').innerHTML = `<div class="cal-h"><b>January</b><span>2027</span></div><div class="cal-g">${cells.join('')}</div><p class="cal-note">${ONLY_WEDDING ? 'The circle marks our wedding day' : 'Dots mark Mehndi, Raas &amp; Haldi · the circle, our wedding'}</p>`;
})();

/* ---------- countdown ---------- */
const target = IST(CONFIG.weddingStart).getTime();
const cdEls = Object.fromEntries($$('#count b').map(b => [b.dataset.u, b]));
const pad = n => String(n).padStart(2, '0');
const tick = () => {
  let t = Math.max(0, target - Date.now()) / 1000;
  if (t <= 0) { $('#count').innerHTML = '<div style="grid-column:1/-1"><b>Just married</b><span>thank you for your blessings</span></div>'; clearInterval(cdTimer); return; }
  const d = Math.floor(t / 86400); t -= d * 86400; const h = Math.floor(t / 3600); t -= h * 3600; const m = Math.floor(t / 60), s = Math.floor(t - m * 60);
  [['d', String(d)], ['h', pad(h)], ['m', pad(m)], ['s', pad(s)]].forEach(([k, v]) => {
    const el = cdEls[k]; if (el.textContent === v) return; el.textContent = v;
    if (window.gsap && !reduce && el.dataset.ready) gsap.fromTo(el, { yPercent: -45, opacity: 0, rotateX: 70 }, { yPercent: 0, opacity: 1, rotateX: 0, duration: .45, ease: 'back.out(2)' });
    el.dataset.ready = 1;
  });
};
const cdTimer = setInterval(tick, 1000); tick();

/* ---------- calendar links ---------- */
const gcal = e => {
  const v = VENUES[e.venue], s = IST(e.start), end = new Date(s.getTime() + e.hours * 3600e3);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${enc(e.name + ' · Liza & Krutarth')}&dates=${stamp(s)}/${stamp(end)}&details=${enc(e.line)}&location=${enc(v.name + ', ' + v.address)}&ctz=Asia/Kolkata`;
};
$('#gcalWedding').href = gcal(EVENTS.find(e => e.main) || EVENTS[EVENTS.length - 1]);
$('#icsAll').addEventListener('click', () => {
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Liza & Krutarth//Wedding//EN', 'CALSCALE:GREGORIAN'];
  EV.forEach((e, i) => {
    const v = VENUES[e.venue], s = IST(e.start), end = new Date(s.getTime() + e.hours * 3600e3);
    L.push('BEGIN:VEVENT', `UID:liza-krutarth-${i}@invite`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(s)}`, `DTEND:${stamp(end)}`, `SUMMARY:${e.name} · Liza & Krutarth`, `DESCRIPTION:${e.line}`, `LOCATION:${(v.name + ', ' + v.address).replace(/,/g, '\\,')}`, 'END:VEVENT');
  });
  L.push('END:VCALENDAR');
  try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([L.join('\r\n')], { type: 'text/calendar' })); a.download = 'liza-krutarth-wedding.ics'; body.appendChild(a); a.click(); a.remove(); } catch (err) { /* blocked in previews */ }
});

/* ---------- the chapters: five celebrations, or the wedding alone ---------- */
$('#track').innerHTML = EV.map(e => `
  <article class="ch" id="ch-${e.id}" style="--bg:${e.bg};--ink2:${e.ink};--acc:${e.acc}" aria-label="${esc(e.name)}">
    <div class="ch-wm" aria-hidden="true">${e.wm}</div>
    <div class="ch-grid">
      <div class="ch-art ${e.art}">${Art[e.art]()}</div>
      <div class="ch-text">
        <p class="ch-day">${esc(fmtDay(e.start))}</p>
        <h3 class="ch-title">${e.title}</h3>
        <p class="ch-tag">${esc(e.line)}</p>
        <div class="ch-time"><b>${fmtTime(e.start)}</b><span>${e.main ? 'the wedding' : 'onwards'}</span></div>
        <p class="ch-venue">at <a href="#v-${e.venue}">${esc(VENUES[e.venue].name)}</a></p>
        <div class="btns"><a class="btn line" href="${gcal(e)}" target="_blank" rel="noopener">Add to calendar</a><a class="btn line" href="${esc(mapDir(VENUES[e.venue]))}" target="_blank" rel="noopener">Directions</a></div>
      </div>
    </div>
  </article>`).join('');
$('#chDots').innerHTML = EV.map(() => '<span></span>').join('');
$('#chapters').classList.toggle('single', EV.length === 1);
$$('.diyas').forEach(el => { el.innerHTML = Array.from({ length: 7 }, (_, i) => `<button class="diya unlit" type="button" aria-label="Light diya ${i + 1}">${Art.diya()}</button>`).join(''); });
$$('.diyas .flame').forEach(f => { f.style.animationDelay = `${-Math.random() * 2}s`; f.style.animationDuration = `${1.1 + Math.random() * .8}s`; });

/* ---------- venues ---------- */
const framed = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
$('#vgrid').classList.toggle('one', Object.keys(VEN).length === 1);
$('#vgrid').innerHTML = Object.entries(VEN).map(([id, v]) => `
  <article class="venue rv" id="v-${id}">
    <div class="archwin"><div class="aw-in velvet"><div class="map-art"><span class="aw-art">${Art.compass()}</span></div>${framed ? '' : `<iframe loading="lazy" title="Map to ${esc(v.name)}" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${enc(v.query)}&z=15&output=embed"></iframe>`}</div></div>
    <p class="v-for">${esc(v.forText)}</p>
    <h3>${esc(v.name)}</h3>
    <address>${esc(v.address)}</address>
    <div class="btns"><a class="btn gold" href="${esc(mapDir(v))}" target="_blank" rel="noopener">Get directions</a><button class="btn line copy" type="button" data-addr="${esc(v.name + ', ' + v.address)}">Copy address</button></div>
  </article>`).join('');
$$('.copy').forEach(b => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(b.dataset.addr); b.textContent = 'Copied'; } catch (e) { b.textContent = 'Copy not allowed here'; }
  setTimeout(() => { b.textContent = 'Copy address'; }, 1800);
}));
$$('.archwin').forEach(a => a.insertAdjacentHTML('beforeend', archLines()));

/* ---------- our story: this design uses only its own five photos (ROYAL in data.js, files in img/royal) ---------- */
const PH = ROOT + 'img/royal/', ALBUM_R = ROYAL.album;
const src = n => `${PH}${n}.jpg`, sm = n => `${PH}sm/${n}.jpg`;
/* big story photos: the small copy on phones, the full one on large screens */
const bigImg = n => `<img src="${sm(n)}" srcset="${sm(n)} 600w, ${src(n)} 1200w" sizes="(max-width: 700px) 92vw, 46vw" alt="" decoding="async" fetchpriority="low">`;
$('#scenes').innerHTML = ROYAL.story.map((sc, i) => {
  const arch = i % 2 === 0, pols = sc.pols || [];
  return `<article class="scene${i % 2 ? ' flip' : ''}${pols.length ? '' : ' solo'}">
    <figure class="sc-big ${arch ? 'arch' : 'rect'}" data-photo="${sc.photo}"><div class="frame">${bigImg(sc.frame || sc.photo)}</div>${arch ? archLines() : ''}</figure>
    <div class="sc-cap rv"><p class="sc-season">${sc.season}</p><h3>${sc.title}</h3>${sc.line ? `<p class="sc-line">${esc(sc.line)}</p>` : ''}</div>
    ${pols.length ? `<div class="sc-pols">${pols.map(([n, c], k) => `<figure class="pol ${k ? 'b' : 'a'}" data-photo="${n}"><img src="${sm(n)}" alt="" decoding="async" fetchpriority="low"><figcaption>${esc(c)}</figcaption></figure>`).join('')}</div>` : ''}
  </article>`;
}).join('');

/* ---------- photo album ---------- */
const lb = $('#lb'), lbTrack = $('#lbTrack'), lbN = $('#lbN');
let lbBuilt = false, lastFocus = null;
const lbIndex = () => Math.round(lbTrack.scrollLeft / lbTrack.clientWidth);
const sharpen = i => [i, i + 1, i - 1, i + 2].forEach(k => {   // full-size photo for this slide and its neighbours, swapped in once decoded
  const f = lbTrack.children[k], im = f && f.querySelector('img[data-full]'); if (!im) return;
  const url = im.dataset.full; delete im.dataset.full; im.loading = 'eager';
  const pre = new Image(); pre.src = url; (pre.decode ? pre.decode() : Promise.resolve()).catch(() => {}).then(() => { im.src = url; });
});
const lbGo = (i, smooth) => { i = Math.max(0, Math.min(ALBUM_R.length - 1, i)); sharpen(i); lbTrack.scrollTo({ left: i * lbTrack.clientWidth, behavior: smooth && !reduce ? 'smooth' : 'auto' }); lbN.textContent = `${i + 1} / ${ALBUM_R.length}`; };
function openAlbum(name) {
  if (!lbBuilt) { lbTrack.innerHTML = ALBUM_R.map((n, i) => `<figure><img src="${sm(n)}" data-full="${src(n)}" alt="Photo ${i + 1} of ${ALBUM_R.length}" loading="lazy" decoding="async"></figure>`).join(''); lbBuilt = true; }
  lastFocus = document.activeElement; lb.hidden = false; body.classList.add('lb-open'); document.documentElement.style.overflow = 'hidden';
  lbGo(Math.max(0, ALBUM_R.indexOf(name)), false); $('#lbClose').focus();
}
function closeAlbum() { lb.hidden = true; body.classList.remove('lb-open'); document.documentElement.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
lbTrack.addEventListener('scroll', () => { const i = lbIndex(); lbN.textContent = `${i + 1} / ${ALBUM_R.length}`; sharpen(i); }, { passive: true });
$('#lbClose').addEventListener('click', closeAlbum);
$('#lbPrev').addEventListener('click', () => lbGo(lbIndex() - 1, true));
$('#lbNext').addEventListener('click', () => lbGo(lbIndex() + 1, true));
addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') closeAlbum();
  if (e.key === 'ArrowRight') lbGo(lbIndex() + 1, true);
  if (e.key === 'ArrowLeft') lbGo(lbIndex() - 1, true);
});
addEventListener('resize', () => { if (!lb.hidden) lbGo(lbIndex(), false); });
$('#openAlbum').addEventListener('click', () => openAlbum());
$$('[data-photo]').forEach(f => f.addEventListener('click', () => { if (f.dataset.dragged) { delete f.dataset.dragged; return; } openAlbum(f.dataset.photo); }));

/* ---------- mobile menu ---------- */
const burger = $('#burger'), menu = $('#menu');
const setMenu = on => { menu.hidden = !on; burger.setAttribute('aria-expanded', on); burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu'); document.documentElement.style.overflow = on ? 'hidden' : '';
  if (on && G && !reduce) G.from($$('a', menu), { y: 24, opacity: 0, stagger: .05, duration: .6, ease: 'power3.out' }); };
burger.addEventListener('click', () => setMenu(menu.hidden));
$$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });

/* ---------- share ---------- */
$('#share').href = `https://wa.me/?text=${enc(`You're invited to the wedding of Liza & Krutarth · Sunday, 31st January 2027 · Someshwar Farm, Surat.\n${location.href.split(/[?#]/)[0]}`)}`;

/* ---------- petals with depth of field, and gold dust ---------- */
const fx = (() => {
  const cv = $('#fx'), cx = cv.getContext('2d');
  let W, H, dpr, parts = [], dust = [], sparks = [], running = false, ambient = 0, burstAt = 0, lastT = 0;
  const COLS = THEME.petals, STARS = THEME.particles === 'stars';
  const sprite = (c, blur) => {
    const s = 64, pad = 18, o = document.createElement('canvas'); o.width = o.height = s + pad * 2;
    const g = o.getContext('2d'); g.translate(o.width / 2, o.height / 2);
    if (blur) g.filter = `blur(${blur}px)`;
    if (STARS) {
      const r = s * .46, gl = g.createRadialGradient(0, 0, 0, 0, 0, r); gl.addColorStop(0, c[1]); gl.addColorStop(.25, c[0]); gl.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gl; g.beginPath(); g.arc(0, 0, r, 0, 6.29); g.fill();
      g.fillStyle = c[1]; g.beginPath();
      for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, rr = k % 2 ? s * .07 : s * .42; g.lineTo(Math.sin(a) * rr, -Math.cos(a) * rr); }
      g.closePath(); g.fill(); return o;
    }
    const gr = g.createLinearGradient(0, s * .45, 0, -s * .45); gr.addColorStop(0, c[0]); gr.addColorStop(1, c[1]);
    g.fillStyle = gr; g.beginPath(); g.moveTo(0, s * .45);
    g.bezierCurveTo(-s * .5, s * .15, -s * .42, -s * .45, -s * .08, -s * .42); g.quadraticCurveTo(0, -s * .34, s * .08, -s * .42);
    g.bezierCurveTo(s * .42, -s * .45, s * .5, s * .15, 0, s * .45); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, s * .38); g.quadraticCurveTo(-3, 0, 0, -s * .3); g.stroke();
    return o;
  };
  const SPR = COLS.map(c => [sprite(c, 0), sprite(c, 2.5), sprite(c, 7)]);
  const resize = () => { dpr = 1; W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  const LAYERS = [{ s: [9, 14], v: [.35, .6], b: 0, a: .75 }, { s: [16, 24], v: [.7, 1.1], b: 1, a: .9 }, { s: [44, 64], v: [1.6, 2.3], b: 2, a: .85 }];
  const mk = (burst, layer) => {
    const L = LAYERS[layer], c = Math.floor(Math.random() * COLS.length);
    return { L: layer, x: Math.random() * W, y: burst ? -Math.random() * H * 1.4 - 20 : -60, s: L.s[0] + Math.random() * (L.s[1] - L.s[0]), vy: L.v[0] + Math.random() * (L.v[1] - L.v[0]),
      vx: (Math.random() - .5) * .5, r: Math.random() * 6.28, vr: (Math.random() - .5) * .03, ph: Math.random() * 6.28, img: SPR[c][L.b], a: L.a };
  };
  const burst = (n = 1) => {
    const small = W < 700; burstAt = performance.now();
    [[small ? 30 : 60, 0], [small ? 12 : 28, 1], [small ? 3 : 7, 2]].forEach(([k, l]) => { for (let i = 0; i < k * n; i++) parts.push(mk(true, l)); });
    start();
  };
  const frame = now => {
    const f = Math.min(3, Math.max(.25, (now - lastT) / 16.667)); lastT = now;   // movement per 60th of a second, so 120 Hz screens and slow phones move at the same speed
    cx.clearRect(0, 0, W, H);
    for (const d of dust) {
      d.y -= d.v * f; d.t += .02 * f; if (d.y < -10) { d.y = H + 10; d.x = Math.random() * W; }
      cx.globalAlpha = (.35 + .65 * Math.abs(Math.sin(d.t))) * d.a; cx.fillStyle = THEME.dust; cx.beginPath(); cx.arc(d.x, d.y, d.r, 0, 6.28); cx.fill();
    }
    const cap = ambient * (W < 700 ? 12 : 22), fading = !ambient && performance.now() - burstAt > 7000;
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.ph += .02 * f; p.x += (p.vx + Math.sin(p.ph) * .6 * (p.L + 1) * .5) * f; p.y += p.vy * f; p.r += p.vr * f;
      if (fading) { p.a -= .012 * f; if (p.a <= 0) { parts.splice(i, 1); continue; } }
      if (p.y > H + 70) { if (parts.length > cap) { parts.splice(i, 1); continue; } Object.assign(p, mk(false, p.L)); }
      const flip = Math.cos(p.ph * 1.3);
      cx.save(); cx.globalAlpha = p.a; cx.translate(p.x, p.y); cx.rotate(p.r); cx.scale(1, .35 + .65 * Math.abs(flip));
      const k = p.s / 64; cx.drawImage(p.img, -p.img.width * k / 2, -p.img.height * k / 2, p.img.width * k, p.img.height * k); cx.restore();
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const k = sparks[i]; k.x += k.vx * f; k.y += k.vy * f; k.vy += k.g * f; k.vx *= Math.pow(.97, f); k.life -= k.dl * f;
      if (k.life <= 0) { sparks.splice(i, 1); continue; }
      cx.globalAlpha = k.life; cx.fillStyle = k.c; cx.beginPath(); cx.arc(k.x, k.y, k.r * (.4 + .6 * k.life), 0, 6.29); cx.fill();
    }
    cx.globalAlpha = 1;
    if (parts.length || dust.length || sparks.length) requestAnimationFrame(frame); else running = false;
  };
  function start() { if (reduce || running) return; running = true; lastT = performance.now(); requestAnimationFrame(frame); }
  resize(); addEventListener('resize', resize);
  const SPARK = ['#f3dc9a', '#ffe9b0', '#ffffff', '#f06a86', '#ffc94d'];
  const pop = (x, y, n = 16, cols = SPARK, spread = 1) => {
    if (reduce) return;
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.29, v = (1.5 + Math.random() * 4.5) * spread;
      sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1.5, g: .12, r: 1.6 + Math.random() * 2.6, life: 1, dl: .018 + Math.random() * .02, c: cols[i % cols.length] }); }
    if (sparks.length > 400) sparks.splice(0, sparks.length - 400);
    start();
  };
  const trail = (x, y) => {
    if (reduce || sparks.length > 160) return;
    sparks.push({ x, y, vx: (Math.random() - .5) * .8, vy: Math.random() * .6 + .2, g: .02, r: 1.2 + Math.random() * 1.8, life: 1, dl: .03, c: SPARK[Math.floor(Math.random() * 3)] });
    start();
  };
  return {
    burst, start, pop, trail,
    dustOn(n) { if (reduce) return; dust = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, r: .6 + Math.random() * 1.6, v: .15 + Math.random() * .4, t: Math.random() * 6, a: .5 + Math.random() * .5 })); start(); },
    dustOff() { dust = []; },
    setAmbient(v) { ambient = v; if (v && !parts.length) burst(.25); },
  };
})();

/* ---------- music ---------- */
const synth = (() => {
  let C, master, timer, next = 0, tan = 0, mel = 0, idx = 7, phrase = 0;
  const SA = 146.83, SCALE = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3];
  const note = i => SA * 2 * SCALE[((i % 5) + 5) % 5] * 2 ** Math.floor(i / 5);
  const setup = () => {
    C = new (window.AudioContext || window.webkitAudioContext)();
    master = C.createGain(); master.gain.value = 0; master.connect(C.destination);
    const rev = C.createConvolver(), len = C.sampleRate * 3, ir = C.createBuffer(2, len, C.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2.6; }
    rev.buffer = ir; const wet = C.createGain(); wet.gain.value = .5; rev.connect(wet); wet.connect(master);
    C.bus = C.createGain(); C.bus.connect(master); C.bus.connect(rev);
  };
  const voice = (f, t, dur, vol, type, cut) => {
    const o = C.createOscillator(), g = C.createGain(), lp = C.createBiquadFilter();
    o.type = type; o.frequency.value = f; lp.type = 'lowpass'; lp.frequency.value = cut;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(lp); lp.connect(g); g.connect(C.bus); o.start(t); o.stop(t + dur + .05);
  };
  const pluck = (f, t, v) => { voice(f, t, 2.4, v, 'triangle', 3200); voice(f * 2, t, 1.2, v * .25, 'sine', 5000); voice(f * 3.01, t, .5, v * .08, 'sine', 6000); };
  const schedule = () => {
    while (next < C.currentTime + .6) {
      if (next >= tan) { [SA * .75, SA, SA, SA / 2].forEach((f, k) => { const t = tan + k * 1.3; voice(f, t, 4.5, .05, 'sawtooth', 900); voice(f * 1.003, t, 4.5, .03, 'sawtooth', 700); }); tan += 5.2; }
      if (next >= mel) {
        if (phrase <= 0) { phrase = 5 + Math.floor(Math.random() * 6); mel += 1.6; }
        else {
          idx = Math.max(3, Math.min(12, idx + [-2, -1, -1, 1, 1, 2, 0][Math.floor(Math.random() * 7)]));
          pluck(note(idx), mel, .11); if (Math.random() < .2) pluck(note(idx), mel + .12, .05);
          mel += [.45, .45, .9, .9, .3, 1.35][Math.floor(Math.random() * 6)]; phrase--;
        }
      }
      next = Math.min(tan, mel);
    }
  };
  return {
    play: async () => {
      if (!C) setup(); await C.resume();
      if (!timer) { next = tan = mel = C.currentTime + .1; timer = setInterval(schedule, 150); schedule(); }
      master.gain.cancelScheduledValues(C.currentTime); master.gain.setTargetAtTime(.9, C.currentTime, .8);
    },
    pause: () => { if (C) { master.gain.setTargetAtTime(0, C.currentTime, .25); setTimeout(() => { if (master.gain.value < .05) { clearInterval(timer); timer = null; } }, 1200); } },
  };
})();
/* the song from CONFIG.music, faded in and out; falls back to the built-in melody if the file is missing */
const music = (() => {
  const M = CONFIG.music || {}, vol = Math.max(0, Math.min(1, M.volume ?? .7));
  let a = null, useSynth = !M.file, fade = 0, started = false;
  if (M.file) {
    a = new Audio(); a.preload = 'none'; a.loop = true; a.src = atRoot(M.file); a.volume = 0;
    a.addEventListener('error', () => { if (!useSynth) { useSynth = true; if (playing) synth.play(); } });
  }
  const ramp = (to, ms, done) => {
    cancelAnimationFrame(fade); const from = a.volume, t0 = performance.now();
    const step = t => { const k = Math.max(0, Math.min(1, (t - t0) / ms)); a.volume = Math.max(0, Math.min(1, from + (to - from) * k)); if (k < 1) fade = requestAnimationFrame(step); else if (done) done(); };
    fade = requestAnimationFrame(step);
  };
  return {
    get title() { return useSynth ? '' : (M.title || ''); },
    async play() {
      if (useSynth) return synth.play();
      if (!started && M.start) { try { a.currentTime = M.start; } catch (e) { /* set once metadata loads */ a.addEventListener('loadedmetadata', () => { a.currentTime = M.start; }, { once: true }); } }
      started = true;
      try { await a.play(); ramp(vol, 2200); }
      catch (err) { if (err && err.name === 'NotAllowedError') throw err; useSynth = true; return synth.play(); }
    },
    pause() { if (useSynth) return synth.pause(); ramp(0, 600, () => a.pause()); },
  };
})();
const mBtn = $('#music');
let playing = false, pausedByHide = false;
const setPlaying = on => {
  playing = on; mBtn.setAttribute('aria-pressed', on); mBtn.setAttribute('aria-label', on ? 'Pause music' : 'Play music');
  $('.m-txt', mBtn).textContent = on ? (music.title ? `♪ ${music.title}` : 'Music on') : 'Music off';
};
mBtn.addEventListener('click', () => { if (playing) { music.pause(); setPlaying(false); } else { Promise.resolve(music.play()).then(() => setPlaying(true)).catch(() => setPlaying(false)); setPlaying(true); } });
document.addEventListener('visibilitychange', () => {
  if (document.hidden && playing) { music.pause(); pausedByHide = true; }
  else if (!document.hidden && pausedByHide) { pausedByHide = false; Promise.resolve(music.play()).catch(() => setPlaying(false)); }
});

/* ---------- pointer: foil sheen & card tilt ---------- */
const card = $('#card3d'), cover = $('#openCard');
const sheenEls = $$('.foil, .front');
let raf = 0, px = .5, py = .5, tx = 0, ty = 0, trailOn = false;
const para = G && !reduce ? [['.hero-mandala', -26], ['#heroContent', 10], ['#jhOrn', 16]].map(([sel, k]) => [G.quickTo(sel, 'x', { duration: .9, ease: 'power3' }), G.quickTo(sel, 'y', { duration: .9, ease: 'power3' }), k]) : [];
const parallax = (nx, ny) => { if (opened && scrollY < innerHeight) para.forEach(([qx, qy, k]) => { qx(nx * k); qy(ny * k); }); };
addEventListener('pointermove', e => {
  px = e.clientX / innerWidth; py = e.clientY / innerHeight; tx = e.clientX; ty = e.clientY; trailOn = true;
  if (!raf) raf = requestAnimationFrame(() => {
    raf = 0; const mx = px.toFixed(3); sheenEls.forEach(el => el.style.setProperty('--mx', mx));
    if (!opened && G && !reduce) G.to(card, { rotateY: (px - .5) * 16, rotateX: -(py - .5) * 10, duration: .9, ease: 'power3.out' });
    else parallax(px - .5, py - .5);
    if (trailOn && (opened || finePointer)) { fx.trail(tx, ty); trailOn = false; }
  });
}, { passive: true });
/* phones: tilt the phone and the hero shifts with it (Android; iPhones ignore this silently) */
addEventListener('deviceorientation', e => { if (e.gamma == null) return; parallax(Math.max(-1, Math.min(1, e.gamma / 30)) * .5, Math.max(-1, Math.min(1, (e.beta - 45) / 30)) * .5); }, { passive: true });
/* tap anywhere quiet: a little shower of gold */
addEventListener('click', e => {
  if (!opened || e.target.closest('a,button,input,textarea,canvas,[data-photo],.lb,.menu,.ch-art,.cal')) return;
  fx.pop(e.clientX, e.clientY, 14);
});

/* ---------- open the card ---------- */
let opened = false;
const intro = $('#intro');
const finishIntro = () => {
  intro.remove(); body.classList.remove('is-locked'); body.classList.add('is-open');
  fx.dustOff(); fx.setAmbient(1);
  if (ST) ST.refresh();
  heroIn();
};
function openCard() {
  if (opened) return; opened = true;
  buzz([18, 60, 28]);
  Promise.resolve().then(() => music.play()).then(() => setPlaying(true)).catch(() => setPlaying(false));
  if (!G || reduce) {
    intro.style.transition = 'opacity .7s'; intro.style.opacity = 0; fx.burst(.6);
    setTimeout(finishIntro, 700); return;
  }
  const wide = innerWidth > 820, cw = card.offsetWidth;
  G.timeline()
    .to(card, { rotateX: 0, rotateY: 0, duration: .35, ease: 'power2.out' })
    .addLabel('open')
    .to('.intro-hint', { opacity: 0, duration: .4 }, 'open')
    .to(card, { x: wide ? cw / 2 : 0, duration: 1.4, ease: 'power3.inOut' }, 'open')
    .to(cover, { rotateY: -176, duration: 1.6, ease: 'power3.inOut' }, 'open')
    .add(() => fx.burst(1), 'open+=.7')
    .to(card, { scale: wide ? 1.06 : 1.04, duration: 1.2, ease: 'sine.inOut' }, '>-.1')
    .to(intro, { opacity: 0, duration: 1, ease: 'power2.inOut' }, '>-.5')
    .add(finishIntro);
}
cover.addEventListener('click', openCard);
intro.addEventListener('click', e => { if (e.target === intro || e.target.closest('.stage')) openCard(); });

function heroIn() {
  if (!G || reduce) return;
  G.timeline()
    .from([jh, jhOrn], { scale: 1.18, opacity: 0, duration: 1.2, ease: 'power3.out', transformOrigin: zoomOrigin })
    .from('.hero-mandala', { opacity: 0, scale: .8, rotate: -30, duration: 2.4, ease: 'power2.out' }, 0)
    .from(['.h-mark', '.h-om', '.h-bless', '#heroContent .label'], { opacity: 0, y: 16, duration: 1, stagger: .12, ease: 'power3.out' }, .5)
    .fromTo('.nm', { clipPath: 'inset(-20% 100% -20% 0)' }, { clipPath: 'inset(-20% -5% -20% 0)', duration: 1.5, stagger: .45, ease: 'power2.inOut' }, .9)
    .from('.h-amp', { opacity: 0, scale: .6, duration: .8, ease: 'back.out(2)' }, 1.4)
    .from(['.h-vows', '.h-date', '#heroContent .h-place', '.h-cue'], { opacity: 0, y: 14, duration: .9, stagger: .12, ease: 'power3.out' }, 2.1);
}

/* intro: write the guest's name on the "To," line, and float the gold dust */
if (G && !reduce) { G.set(card, { transformPerspective: 2400, opacity: 0 }); G.set('.intro-hint', { opacity: 0 }); }
function startIntro() {
  const hi = $('#heroImg'); if (hi && hi.decode) hi.decode().catch(() => {});
  fx.dustOn(innerWidth < 700 ? 40 : 70);
  if (G && !reduce) {
    G.fromTo(card, { y: 60, rotateX: 18, opacity: 0 }, { y: 0, rotateX: 0, opacity: 1, duration: 1.6, ease: 'power3.out', delay: .2 });
    G.to('.guest-hand', { clipPath: 'inset(0 0% 0 0)', duration: 2, ease: 'power1.inOut', delay: 1.4 });
    G.to('.intro-hint', { opacity: 1, duration: 1, delay: 2.2 });
  } else { $('.guest-hand').style.clipPath = 'none'; }
}

/* preloader: wait for fonts + the card photo (never longer than ~3.5s) */
(() => {
  const loader = $('#loader'), bar = $('#ldBar');
  let introStarted = false;
  const go = () => { if (introStarted) return; introStarted = true; startIntro(); };
  window.__startIntro = go;
  if (!loader || loader.classList.contains('done')) { go(); return; }
  const jobs = [
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = ROOT + 'img/royal/medallion.jpg'; }),
  ];
  let done = 0; const step = () => { done++; bar.style.transform = `scaleX(${.15 + .85 * done / jobs.length})`; };
  bar.style.transform = 'scaleX(.15)';
  const ready = Promise.all(jobs.map(j => Promise.resolve(j).then(step, step)));
  Promise.race([ready, new Promise(r => setTimeout(r, 3500))]).then(() => {
    bar.style.transform = 'scaleX(1)';
    setTimeout(() => { loader.classList.add('done'); go(); setTimeout(() => loader.remove(), 1000); }, reduce ? 0 : 350);
  });
})();

/* ---------- scratch the gold to reveal the date ---------- */
(() => {
  const box = $('#scratch'), discs = $$('.sc-disc', box);
  let left = discs.length;
  const finished = () => { box.classList.add('all'); buzz([30, 80, 30, 80, 60]); fx.burst(.7); };
  const ctrls = discs.map(disc => {
    const cv = $('canvas', disc), g = cv.getContext('2d');
    let size = 0, done = false, down = false, last = null, n = 0, started = false;
    const paint = () => {
      size = disc.clientWidth; const dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = cv.height = Math.round(size * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gr = g.createLinearGradient(0, 0, size, size);
      [[0, '#f6e2a6'], [.3, '#c99a45'], [.5, '#f3dc9a'], [.72, '#a87a2a'], [1, '#e9cf8a']].forEach(([o, c]) => gr.addColorStop(o, c));
      g.fillStyle = gr; g.fillRect(0, 0, size, size);
      g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = .7;
      for (let r = size * .14; r < size * .5; r += size * .045) { g.beginPath(); g.arc(size / 2, size / 2, r, 0, 6.29); g.stroke(); }
      g.save(); g.translate(size / 2, size / 2); g.strokeStyle = 'rgba(120,80,20,.35)';
      for (let k = 0; k < 16; k++) { g.rotate(Math.PI / 8); g.beginPath(); g.ellipse(0, -size * .3, size * .035, size * .12, 0, 0, 6.29); g.stroke(); }
      g.restore();
      g.fillStyle = 'rgba(74,13,25,.75)'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = `400 ${size * .3}px "Pinyon Script", cursive`; g.fillText('✦', size / 2, size / 2);
    };
    const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * size / r.width, (e.clientY - r.top) * size / r.height]; };
    const check = () => {
      const d = g.getImageData(0, 0, cv.width, cv.height).data; let c = 0, t = 0;
      for (let i = 3; i < d.length; i += 4 * 23) { t++; if (d[i] < 50) c++; }
      if (c / t > .5) reveal();
    };
    const line = (a, b) => {
      g.globalCompositeOperation = 'destination-out'; g.lineWidth = size * .2; g.lineCap = 'round';
      g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0] + .01, b[1]); g.stroke(); g.globalCompositeOperation = 'source-over';
      if (++n % 8 === 0) check();
    };
    function reveal() {
      if (done) return; done = true; cv.style.opacity = 0; cv.style.pointerEvents = 'none'; disc.classList.add('done'); buzz(20);
      setTimeout(() => cv.remove(), 900); if (--left === 0) finished();
    }
    cv.addEventListener('pointerdown', e => { down = true; last = pt(e); try { cv.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ } line(last, last); if (!started) { started = true; buzz(8); } });
    cv.addEventListener('pointermove', e => { if (!down) return; const p = pt(e); line(last, p); last = p; });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => cv.addEventListener(t, () => { if (down) { down = false; check(); } }));
    paint();
    return { reveal, paint, get done() { return done; }, get started() { return started; } };
  });
  if (document.fonts) document.fonts.ready.then(() => ctrls.forEach(c => { if (!c.started && !c.done) c.paint(); }));
  addEventListener('resize', () => ctrls.forEach(c => { if (!c.started && !c.done) c.paint(); }));
  $('#scSkip').addEventListener('click', () => ctrls.forEach((c, i) => setTimeout(() => c.reveal(), i * 250)));
})();

/* ---------- light the diyas ---------- */
(() => {
  const ds = $$('.diyas .diya'), hint = $('#diyaHint');
  let lit = 0;
  const words = ['', 'One for love', 'One for laughter', 'One for health', 'One for prosperity', 'One for family', 'One for friendship', ''];
  ds.forEach(d => d.addEventListener('click', () => {
    if (!d.classList.contains('unlit')) return;
    d.classList.remove('unlit'); d.setAttribute('aria-label', 'Diya lit'); lit++; buzz(12);
    if (G && !reduce) G.fromTo(d, { y: -6 }, { y: 0, duration: .6, ease: 'bounce.out' });
    if (lit < ds.length) hint.textContent = `${words[lit]} · ${ds.length - lit} to go`;
    else { hint.textContent = 'Your blessings are on their way to Liza & Krutarth ✨'; fx.burst(.9); buzz([30, 70, 30, 70, 90]); }
  }));
})();

/* ---------- touch of play: drag the polaroids, tilt the photographs ---------- */
if (G && !reduce && finePointer) {
  let z = 5;
  $$('.pol').forEach(pol => {
    const base = pol.classList.contains('a') ? -5 : 4;
    let drag = false, moved = false, sx = 0, sy = 0, ox = 0, oy = 0;
    pol.addEventListener('pointerenter', () => { if (!drag) G.to(pol, { rotate: 0, scale: 1.05, duration: .5, ease: 'power3.out' }); });
    pol.addEventListener('pointerleave', () => { if (!drag) G.to(pol, { rotate: base, scale: 1, duration: .6, ease: 'power3.out' }); });
    pol.addEventListener('pointerdown', e => { if (e.button) return; drag = true; moved = false; sx = e.clientX; sy = e.clientY; pol.setPointerCapture(e.pointerId); pol.style.zIndex = ++z; pol.style.cursor = 'grabbing'; });
    pol.addEventListener('pointermove', e => {
      if (!drag) return; const dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.hypot(dx, dy) > 6) moved = true;
      if (moved) G.to(pol, { x: ox + dx, y: oy + dy, rotate: Math.max(-12, Math.min(12, dx * .04)), duration: .25, ease: 'power2.out' });
    });
    pol.addEventListener('pointerup', e => {
      if (!drag) return; drag = false; pol.style.cursor = '';
      if (moved) { ox += e.clientX - sx; oy += e.clientY - sy; pol.dataset.dragged = '1'; G.to(pol, { rotate: base * .6, duration: .8, ease: 'elastic.out(1,.5)' }); }
    });
  });
  $$('.sc-big, .cp-photo').forEach(el => {
    G.set(el, { transformPerspective: 1100 });
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); G.to(el, { rotateY: ((e.clientX - r.left) / r.width - .5) * 8, rotateX: -((e.clientY - r.top) / r.height - .5) * 8, duration: .6, ease: 'power3.out' }); });
    el.addEventListener('pointerleave', () => G.to(el, { rotateY: 0, rotateX: 0, duration: 1, ease: 'power3.out' }));
  });
}

/* ---------- tap to play: every celebration's artwork answers a touch ---------- */
$$('.ch').forEach(ch => {
  const art = $('.ch-art', ch), e = EVENTS.find(x => `ch-${x.id}` === ch.id);
  art.style.cursor = 'pointer';
  art.setAttribute('role', 'button'); art.setAttribute('tabindex', '0'); art.setAttribute('aria-label', `Play with the ${e.name} artwork`);
  const play = ev => {
    const r = art.getBoundingClientRect(), x = ev && ev.clientX ? ev.clientX : r.left + r.width / 2, y = ev && ev.clientY ? ev.clientY : r.top + r.height / 2;
    fx.pop(x, y, 30, [e.acc, e.ink, '#ffffff', '#f3dc9a'], 1.3); buzz(15);
    if (G && !reduce) G.fromTo(art, { scale: .9, rotate: -6 }, { scale: 1, rotate: 0, duration: 1.1, ease: 'elastic.out(1,.35)', overwrite: 'auto' });
    ch.classList.remove('in'); void ch.offsetWidth; ch.classList.add('in');   /* mehndi redraws, pheras glow again */
  };
  art.addEventListener('click', play);
  art.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); play(); } });
});
$('.cal-g .d.wed').addEventListener('click', ev => { fx.pop(ev.clientX, ev.clientY, 26, ['#f06a86', '#ffb3c1', '#ffffff', '#e9cf8a'], 1.1); buzz(12); });
$('.cal-g .d.wed').style.cursor = 'pointer';

/* ---------- scroll choreography ---------- */
addEventListener('resize', () => { drawJharokha(); });
const progress = $('#progress');
addEventListener('scroll', () => {
  const h = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
  fx.setAmbient(scrollY < innerHeight * 1.6 ? 1 : 0);
}, { passive: true });

const chapters = $('#chapters'), chEls = $$('.ch'), dots = $$('#chDots span');
const markIn = el => el.classList.add('in');

if (G && ST && !reduce) {
  /* through the window: the frame flies past, the couple's photo comes up, a line of blessing settles */
  G.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: '+=110%', pin: true, scrub: .35 } })
    .to([jh, jhOrn], { scale: 4.4, ease: 'power2.in', transformOrigin: () => zoomOrigin, duration: .55 }, 0)
    .to('#heroContent', { scale: 1.12, opacity: 0, ease: 'power1.in', duration: .4 }, 0)
    .to('.hero-mandala', { rotate: 50, scale: 1.25, opacity: 0, ease: 'none', duration: .55 }, 0)
    .to('.h-cue', { opacity: 0, duration: .08 }, 0)
    .fromTo('.hero-photo', { opacity: 0, scale: 1.18 }, { opacity: 1, scale: 1, ease: 'power2.out', duration: .6 }, .25)
    .fromTo('.hero-cap', { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: 'power2.out', duration: .3 }, .62)
    .to({}, { duration: .12 });

  /* our story: slow parallax inside every frame */
  $$('.frame img').forEach(img => G.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: img.closest('.scene'), start: 'top bottom', end: 'bottom top', scrub: true } }));
  $$('.scene').forEach(sc => {
    G.from($('.sc-big', sc), { y: 60, opacity: 0, duration: 1.3, ease: 'power3.out', scrollTrigger: { trigger: sc, start: 'top 85%' } });
    if ($('.sc-pols', sc)) G.from($$('.pol', sc), { y: 80, opacity: 0, rotate: (i) => i ? 14 : -14, stagger: .15, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: $('.sc-pols', sc), start: 'top 90%' } });
  });
  G.from('.cp-photo img', { scale: 1.3, duration: 2.4, ease: 'power2.out', scrollTrigger: { trigger: '.cp-photo', start: 'top 85%' } });

  $$('.rv').forEach(el => G.from(el, { y: 28, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' } }));
  G.from('.sec-mark', { rotate: -120, opacity: 0, scale: .6, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: '.sec-mark', start: 'top 90%' } });
  G.fromTo('.cal-g .d.wed path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', delay: .5, scrollTrigger: { trigger: '#cal', start: 'top 75%' } });
  G.from('.diyas svg', { y: 30, opacity: 0, stagger: .08, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '#contact', start: 'top 80%' } });

  const mm = G.matchMedia(), many = chEls.length > 1;   // a single chapter (the wedding-only page) simply scrolls by
  if (many) mm.add('(min-width: 980px)', () => {
    chapters.classList.add('hscroll');
    const track = $('#track'), dist = () => track.scrollWidth - innerWidth;
    const tw = G.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: {
      trigger: chapters, start: 'top top', end: () => '+=' + dist() * 1.1, pin: true, scrub: .4, invalidateOnRefresh: true,
      onUpdate: self => { const i = Math.round(self.progress * (chEls.length - 1)); dots.forEach((d, k) => d.classList.toggle('on', k === i)); chEls.forEach((c, k) => { if (k <= i + .5) markIn(c); }); },
    } });
    ST.create({ trigger: chapters, start: 'top 65%', once: true, onEnter: () => markIn(chEls[0]) });
    chEls.forEach(c => {
      G.from($('.ch-art', c), { rotate: -40, scale: .8, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: tw, start: 'left right', end: 'left left', scrub: true } });
      G.from($('.ch-text', c), { x: 120, opacity: 0, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: tw, start: 'left 85%', end: 'left 25%', scrub: true } });
    });
    return () => { chapters.classList.remove('hscroll'); G.set(track, { clearProps: 'transform' }); };
  });
  mm.add(many ? '(max-width: 979px)' : 'all', () => {
    chEls.forEach(c => {
      ST.create({ trigger: c, start: 'top 88%', once: true, onEnter: () => markIn(c) });
      G.from($('.ch-art', c), { rotate: -30, scale: .85, opacity: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 80%' } });
      G.from($$('.ch-text > *', c), { y: 30, opacity: 0, stagger: .08, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: $('.ch-text', c), start: 'top 85%' } });
    });
  });
  addEventListener('load', () => ST.refresh());
  if (document.fonts) document.fonts.ready.then(() => ST.refresh());
} else {
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { markIn(e.target); io.unobserve(e.target); } }), { threshold: .2 }) : null;
  chEls.forEach(c => io ? io.observe(c) : markIn(c));
}

/* ---------- the small looping animations inside drawings pause while off screen (they repaint every frame) ---------- */
if ('IntersectionObserver' in window) {
  const boxes = new Set($$('.spin-a, .spin-b, .orbit, .flame, .phera').map(el => el.closest('.ch-art, .diyas, [data-art], section, header')).filter(Boolean));
  const pio = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('paused', !e.isIntersecting)), { rootMargin: '120px' });
  boxes.forEach(b => { b.classList.add('paused'); pio.observe(b); });
}
}
