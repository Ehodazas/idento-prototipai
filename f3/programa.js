// F3: briaunotas stiklas – drobė 2D. Kiekviena briauna rodo platesnį, suspaustą vaizdo ruožą; k = 1 migla, k = 0 aišku. Piešiama tik kai kas nors keičiasi.
(() => {
  const { perziura, kalade, D, K, small, calm, $, $$ } = IDENTO, EO = 'cubic-bezier(.23,1,.32,1)', SUB = 4, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
  const cache = new Map(), img = src => { if (!cache.has(src)) { const i = new Image(); i.decoding = 'async'; i.src = src; cache.set(src, i.decode().then(() => i).catch(() => null)); } return cache.get(src); };
  const size = (c, cap = 1.25) => { const r = Math.min(devicePixelRatio || 1, cap), w = Math.round(c.clientWidth * r), h = Math.round(c.clientHeight * r); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } return [w, h, r]; };
  // im vaizdas, sritis (cover), k stiprumas, s poslinkis briaunomis
  function stiklas(x, W, H, im, o) {
    const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, z = Math.max(W / iw, H / ih) * (o.zoom || 1), ox = (W - iw * z) * (o.px ?? .5), oy = (H - ih * z) * (o.py ?? .5), b = o.b, n = Math.ceil(W / b), v0 = clamp(-oy / z, 0, ih), vh = Math.min(ih - v0, H / z);
    for (let j = 0; j < n; j++) { const k = o.kj ? o.kj(j, n) : o.k; if (k < 0) continue; const X = j * b, c = X + b / 2;
      if (k < .004) { const w = Math.min(b, W - X); x.drawImage(im, clamp((X - ox) / z, 0, iw - 1), v0, w / z, vh, X, 0, w + .6, H); continue; }
      for (let q = 0; q < SUB; q++) { const a = q / SUB * 2 - 1, e = (q + 1) / SUB * 2 - 1, f = t => c + t * b / 2 * (1 + k * (3.4 + 2.6 * t * t)) + k * (o.s || 0), u0 = clamp((f(a) - ox) / z, 0, iw - 2), u1 = clamp((f(e) - ox) / z, u0 + 1, iw); x.drawImage(im, u0, v0, u1 - u0, vh, X + (a + 1) / 2 * b, 0, b / SUB + .7, H); } }
    const g = o.ka ?? o.k; if (g > .01) { if (o.gb !== b) { o.gb = b; } const p = briauna(x, b); x.globalAlpha = Math.min(1, g * 1.1); x.fillStyle = p; x.fillRect(0, 0, W, H); x.globalAlpha = 1; }
  }
  const br = new Map(), briauna = (x, b) => { const key = Math.round(b); if (!br.has(key)) { const c = document.createElement('canvas'); c.width = key; c.height = 2; const y = c.getContext('2d'), g = y.createLinearGradient(0, 0, key, 0); [[0, 'rgba(255,255,255,.34)'], [.12, 'rgba(255,255,255,.05)'], [.5, 'rgba(0,0,0,0)'], [.86, 'rgba(0,0,0,.16)'], [1, 'rgba(0,0,0,.36)']].forEach(([s, k]) => g.addColorStop(s, k)); y.fillStyle = g; y.fillRect(0, 0, key, 2); br.set(key, c); } return x.createPattern(br.get(key), 'repeat'); };

  // pradžia: už stiklo – atverstas darbas; keičiant darbą briaunos persiverčia viena po kitos
  const hero = $('.hero'); if (hero) {
    const c = $('.fonas', hero), x = c.getContext('2d', { alpha: false }); let now = null, old = null, p = 1, from = 0, mx = 0, tx = 0, raf = 0, last = 0, want = '', seen = true;
    const paint = () => { const [W, H, r] = size(c), b = Math.round((small.matches ? 20 : 34) * r); if (!now) return; const o = { b, zoom: small.matches ? 1.2 : 1.8, px: 1, k: 1, s: mx * b * 5 }; if (old && p < 1) stiklas(x, W, H, old, { ...o, py: old.py }); stiklas(x, W, H, now, { ...o, py: now.py, kj: old && p < 1 ? (j, n) => (p * 1.5 - Math.abs(j / n - from) * .8 > .5 ? 1 : -1) : undefined, ka: old && p < 1 ? 0 : 1 }); };
    const tick = t => { const dt = Math.min(40, t - (last || t - 16)); last = t; mx += (tx - mx) * (1 - Math.exp(-dt / 160)); if (p < 1) p = Math.min(1, p + dt / 700); paint(); if (p < 1 || Math.abs(tx - mx) > .002) raf = requestAnimationFrame(tick); else { raf = 0; last = 0; old = null; } }, run = () => { if (!raf && seen) raf = requestAnimationFrame(tick); };
    const rodyti = async w => { hero.style.setProperty('--sp', w.spalva); want = w.id; const i = await img(`${K}${w.d}-960.webp`); if (want !== w.id || !i || i === now) return; i.py = w.id === 'atokiai' ? .96 : .5; old = now; now = i; if (!old || calm.matches) { p = 1; old = null; paint(); } else { p = 0; from = clamp(lx, 0, 1); run(); } }; let lx = .5;
    hero.addEventListener('pointermove', e => { lx = e.clientX / innerWidth; if (e.pointerType === 'mouse' && !calm.matches) { tx = lx - .5; run(); } }, { passive: true });
    addEventListener('scroll', () => { if (!calm.matches && scrollY < innerHeight) { tx = scrollY / innerHeight * 1.4; run(); } }, { passive: true }); new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(hero);
    kalade(w => rodyti(w), { step: () => small.matches ? 80 : 150, dir: 1 }); addEventListener('resize', paint);
  }

  // vaizdai, kurie aiškėja slenkant, ir eigos juostos
  const items = $$('[data-stik]').map(c => ({ c, x: c.getContext('2d'), on: false, k: -1, im: null, dalis: c.dataset.stik === 'dalis' }));
  const draw = i => { if (!i.im) return; const [W, H, r] = size(i.c, 1); if (!W) return; if (i.dalis) { stiklas(i.x, W, H, i.im, { b: Math.max(10, W / r / 13) * r, k: +i.c.dataset.k, zoom: 1.35, py: .12 }); return; }
    const b = i.c.getBoundingClientRect(), k = calm.matches ? 0 : clamp((b.top - innerHeight * .78) / (innerHeight * .2)); if (Math.abs(k - i.k) < .004) return; i.k = k; i.c.style.opacity = k ? 1 : 0; if (k) stiklas(i.x, W, H, i.im, { b: 28 * r, k, s: 0 }); };
  let q = 0; const all = () => { q = 0; items.forEach(i => i.on && !i.dalis && draw(i)); }, ask = () => { if (!q) q = requestAnimationFrame(all); };
  const io = new IntersectionObserver(es => es.forEach(e => { const i = items.find(z => z.c === e.target); i.on = e.isIntersecting; if (i.on && !i.im) img(i.c.dataset.src).then(m => { i.im = m; draw(i); }); else if (i.on) draw(i); }), { rootMargin: '25% 0px' }); items.forEach(i => io.observe(i.c));
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', () => items.forEach(i => { i.k = -1; draw(i); }));

  // kontaktai: vardas už stiklo skaidrėja, kai pildoma forma
  const v = $('.vardas'); if (v) { const x = v.getContext('2d'), form = $('form'), src = document.createElement('canvas'); let k = 1, to = 1, raf = 0;
    const text = () => { const [W, H] = size(v, 1.25); src.width = W; src.height = H; const y = src.getContext('2d'); let f = H * 1.2; y.font = `600 ${f}px "Funnel Display"`; f = Math.min(f, f * W * .985 / y.measureText('IDENTO').width); y.font = `600 ${f}px "Funnel Display"`; y.fillStyle = '#fff'; y.textBaseline = 'alphabetic'; y.fillText('IDENTO', 0, Math.min(H * .94, f * .8)); };
    const paint = () => { const [W, H, r] = size(v, 1.25); x.clearRect(0, 0, W, H); stiklas(x, W, H, src, { b: Math.max(7, W / r / 42) * r, k, ka: k * .55 }); }, tick = () => { k += (to - k) * .12; if (Math.abs(to - k) < .004) k = to; paint(); raf = k === to ? 0 : requestAnimationFrame(tick); };
    const upd = () => { const a = form.elements.msg.value.trim().length, b = /^\S+@\S+\.\S{2,}$/.test(form.elements.mail.value.trim()); to = .14 * (1 - clamp(a / 40)) + (b ? 0 : .1); if (calm.matches) { k = to; paint(); } else if (!raf) raf = requestAnimationFrame(tick); };
    document.fonts.load('600 100px "Funnel Display"', 'IDENTO').then(() => { text(); k = to = .24; paint(); }); form.addEventListener('input', upd); addEventListener('resize', () => { text(); paint(); }); }

  // peržiūra: vaizdas išryškėja už stiklo
  let stop = 0; const giedra = async (w, pz) => { const sd = $('.pora .sd', pz); $('.migla', pz)?.remove(); const m = await img(`${K}${w.d}-960.webp`); if (!m || !pz.open || calm.matches) return; const c = document.createElement('canvas'); c.className = 'migla'; c.setAttribute('aria-hidden', 'true'); c.style.cssText = `left:${sd.offsetLeft}px;top:${sd.offsetTop}px;width:${sd.offsetWidth}px;height:${sd.offsetHeight}px`; sd.after(c); const x = c.getContext('2d'), t0 = performance.now(), me = ++stop;
    const f = t => { if (me !== stop || !c.isConnected) { c.remove(); return; } const e = clamp((t - t0) / 640), k = (1 - e) ** 3, [W, H, r] = size(c, 1); stiklas(x, W, H, m, { b: 26 * r, k }); if (e < 1) requestAnimationFrame(f); else c.remove(); }; f(t0); };
  let cur = null; perziura({ turinys: w => { cur = w; }, atidaryti(a, f, pz) { $('.lap', pz).animate([{ transform: 'translateY(26px) scale(.985)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: EO }); giedra(cur, pz); }, atvyko(d, pz, still) { if (!still) giedra(cur, pz); } });
})();
