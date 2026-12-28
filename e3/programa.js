// E3: visą vaizdą kuria viena linijų sistema. Reljefas (vardas, projekto ženklas, įspaustas darbas) – aukščių žemėlapis, kuris pastumia linijas.
(() => {
  const $ = (s, e = document) => e.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)'), X = 5; document.documentElement.classList.add('js');
  const D = JSON.parse($('#duomenys').textContent);
  class Laukas {
    constructor(cv, spalvos) { this.cv = cv; this.c = cv.getContext('2d'); this.sp = spalvos; this.g = null; this.raf = 0; this.p = { x: -999, y: -999, a: 0, ta: 0, tx: 0, ty: 0 }; }
    dydis() { const r = this.cv.getBoundingClientRect(); this.w = Math.round(this.cv.offsetWidth); this.h = Math.round(this.cv.offsetHeight); this.G = this.cv.dataset.laukas === 'darbai' ? 9 : this.w < 480 ? (this.w > 380 && innerWidth > 759 ? 6 : 4.5) : 9; this.d = Math.min(devicePixelRatio || 1, r.height > 1200 ? 1 : 1.5); this.cv.width = this.w * this.d; this.cv.height = this.h * this.d; this.gx = Math.ceil(this.w / X) + 1; this.rn = Math.ceil(this.h / this.G) + 2; const g = this.c.createLinearGradient(0, 0, this.w, 0); this.sp.forEach((s, i) => g.addColorStop(i / (this.sp.length - 1), s)); this.fill = g; }
    // piešinys → aukščiai linijų vietose; kraštai suminkštinami, kad linija lenktųsi, o ne lūžtų
    zemel(pies) {
      const my = this.rn * 3, o = document.createElement('canvas'); o.width = this.gx; o.height = my; const k = o.getContext('2d', { willReadFrequently: true }); k.scale(1 / X, 3 / this.G); k.fillStyle = '#fff'; pies(k, this.w, this.h); const px = k.getImageData(0, 0, this.gx, my).data; let a = new Float32Array(this.gx * my); for (let i = 0; i < a.length; i++) a[i] = px[i * 4 + 3] / 255;
      const bl = (sx, n, s) => { const b = new Float32Array(a.length); for (let i = 0; i < a.length; i++) { let t = 0; for (let j = -n; j <= n; j++) { const q = i + j * s; t += q >= 0 && q < a.length ? a[q] : 0; } b[i] = t / (2 * n + 1); } a = b; }; bl(0, 1, 1); bl(0, 1, 1); bl(0, 1, this.gx);
      const z = new Float32Array(this.gx * this.rn); for (let r = 0; r < this.rn; r++) z.set(a.subarray((r * 3 + 1) * this.gx, (r * 3 + 2) * this.gx), r * this.gx); return z;
    }
    rodyk(pies, ms = 620) { this.pies = pies; if (!this.w) return; const z = this.zemel(pies); if (!this.g || calm.matches || !ms) { this.g = z; this.a = null; this.tapk(); return; } this.a = this.dabar(); this.b = z; this.t0 = performance.now(); this.ms = ms; this.suk(); }
    dabar() { return this.a ? this.tarp(performance.now()) : this.g.slice(); }
    tarp(t) { const u = (t - this.t0) / this.ms, z = new Float32Array(this.b.length); for (let x = 0; x < this.gx; x++) { let e = Math.max(0, Math.min(1, u * 1.6 - .6 * x / this.gx)); e = 1 - (1 - e) ** 3; for (let i = x; i < z.length; i += this.gx) z[i] = this.a[i] + (this.b[i] - this.a[i]) * e; } if (u >= 1) { this.a = null; this.g = this.b; return this.b; } return z; }
    suk() { if (this.raf) return; const f = t => { this.raf = 0; const p = this.p; p.x += (p.tx - p.x) * .2; p.y += (p.ty - p.y) * .2; p.a += (p.ta - p.a) * .12; this.tapk(t); if (this.a || Math.abs(p.ta - p.a) > .01 || (p.a > .01 && Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y) > .5)) this.suk(); }; this.raf = requestAnimationFrame(f); }
    tapk(t = performance.now()) {
      const { c, w, h, gx, rn, d, p, G } = this, z = this.a ? this.tarp(t) : this.g; c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); c.fillStyle = this.fill; c.beginPath(); const R = 120;
      for (let r = 0; r < rn; r++) { const y0 = r * G - 2, up = new Float32Array(gx), th = new Float32Array(gx), near = p.a > .01 && Math.abs(y0 - p.y) < R;
        for (let i = 0; i < gx; i++) { const x = i * X, v = z[r * gx + i]; let y = y0 + Math.sin(x * .0052 + r * .11) * 2.6 - v * G * (G > 8 ? 1.15 : 1.3), q = (G > 8 ? 1.1 : .85) + v * G * (G > 8 ? .28 : .42); if (near) { const m = (x - p.x) ** 2 + (y0 - p.y) ** 2; if (m < R * R) { const e = (1 - m / (R * R)) ** 2 * p.a; y += e * 20; q += e * 1.6; } } up[i] = y; th[i] = q / 2; }
        c.moveTo(0, up[0] - th[0]); for (let i = 1; i < gx; i++) c.lineTo(i * X, up[i] - th[i]); for (let i = gx - 1; i >= 0; i--) c.lineTo(i * X, up[i] + th[i]); c.closePath(); }
      c.fill();
    }
    pele(host) { if (calm.matches) return; host.addEventListener('pointermove', e => { const r = this.cv.getBoundingClientRect(), p = this.p; p.tx = e.clientX - r.left; p.ty = e.clientY - r.top; if (p.a < .02) { p.x = p.tx; p.y = p.ty; } p.ta = 1; this.suk(); }); const out = () => { this.p.ta = 0; this.suk(); }; host.addEventListener('pointerleave', out); host.addEventListener('pointercancel', out); }
  }
  const IRIS = ['#0f5a55', '#12264a', '#5a2470', '#8f1f4b'];
  const zodis = (t, y0, y1, pad = 1) => (k, w, h) => { const H = (y1 - y0) * h, m = innerWidth < 760 ? 26 : 58; k.font = '700 100px "Radio Canada Big"'; k.letterSpacing = '4px'; const s = k.measureText(t).width || 1, z = Math.min((w - 2 * m) / s, H / 74 * pad); k.save(); k.translate((w - s * z) / 2, y0 * h + H / 2 + 36 * z); k.scale(z, z); k.fillText(t, 0, 0); k.restore(); };
  const zenklas = (w, y0, y1, vienas) => w.zenklas ? (k, W, h) => { const S = (y1 - y0) * h, z = S * 1.34, n = vienas ? 1 : Math.max(1, Math.floor((W * .94 - S) / z) + 1), p = new Path2D(w.zenklas); for (let i = 0; i < n; i++) { k.save(); k.translate(vienas ? innerWidth < 760 ? 40 : 56 : (W - S - (n - 1) * z) / 2 + i * z, y0 * h); k.scale(S / 100, S / 100); k.fill(p, 'evenodd'); k.restore(); } } : zodis(w.name.toUpperCase(), y0, y1);
  const L = {}; document.querySelectorAll('[data-laukas]').forEach(c => { L[c.dataset.laukas] = new Laukas(c, c.dataset.laukas === 'vardas' ? ['#a9d8c4', '#cfe0d7', '#d9c6ee', '#ffc1d6'] : IRIS); });
  // pradžia: užvedus, sufokusavus arba (telefone) prabraukus darbą linijos persirašo į jo ženklą
  const hero = L.hero, ji = $('.ji'), tel = matchMedia('(max-width: 759px)'), Z = () => tel.matches ? [.07, .43] : [.07, .53], pagr = () => zodis('IDENTO', ...Z()); let dabar = null;
  const rasyk = id => { if (id === dabar) return; dabar = id; const w = D.find(x => x.id === id); hero.rodyk(w ? zenklas(w, ...Z()) : pagr()); };
  const idOf = e => e.target.closest('li')?.dataset.id;
  ji.addEventListener('pointerover', e => { if (e.pointerType === 'mouse' && idOf(e)) rasyk(idOf(e)); }); ji.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') rasyk(null); }); ji.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) rasyk(idOf(e)); }); ji.addEventListener('focusout', () => rasyk(null));
  let st = 0; ji.addEventListener('scroll', () => { clearTimeout(st); st = setTimeout(() => { if (ji.scrollLeft < 12) return rasyk(null); const m = innerWidth / 2, c = [...ji.children].map(l => [Math.abs(l.getBoundingClientRect().left + l.offsetWidth / 2 - m), l.dataset.id]).sort((a, b) => a[0] - b[0])[0]; rasyk(c[1]); }, 90); }, { passive: true });
  // darbai įspausti lauke: aplink kiekvieną plokštelę linijos pakyla
  const ispausti = k => { const b = L.darbai.cv.getBoundingClientRect(); document.querySelectorAll('#darbai .gr').forEach(g => { const r = g.getBoundingClientRect(); k.fillRect(r.left - b.left - 26, r.top - b.top - 26, r.width + 52, r.height + 40); }); };
  const vard = $('#vard'), raz = () => zodis((vard.value.trim() || 'IDENTO').toUpperCase(), .16, .84, .86); vard.addEventListener('input', () => L.vardas.rodyk(raz(), 380));
  // žemesni laukai piešiami tik priartėjus prie jų
  const arti = new Set(), piesk = k => { L[k].dydis(); L[k].rodyk(k === 'darbai' ? ispausti : raz(), 0); };
  const io = new IntersectionObserver(es => es.forEach(e => { const k = e.target.dataset.laukas; if (e.isIntersecting && !arti.has(k)) { arti.add(k); piesk(k); } }), { rootMargin: '700px 0px' }); ['darbai', 'vardas'].forEach(k => io.observe(L[k].cv));
  const visi = () => { hero.dydis(); hero.rodyk(dabar ? zenklas(D.find(x => x.id === dabar), ...Z()) : pagr(), 0); arti.forEach(piesk); };
  let W = 0, tm = 0; const perziurek = () => { if (innerWidth === W) return; W = innerWidth; visi(); }; addEventListener('resize', () => { clearTimeout(tm); tm = setTimeout(perziurek, 120); });
  document.fonts.load('700 40px "Radio Canada Big"', 'IDENTOĄ').finally(perziurek); new ResizeObserver(() => { if (arti.has('darbai')) piesk('darbai'); }).observe($('#darbai'));
  hero.pele($('.laukas')); L.vardas.pele($('.raz'));
  // peržiūra: kadras „išryškėja“ iš graviūros linijų
  const isr = (el, a, b, ms) => { if (!el.offsetWidth) return Promise.resolve(); el.classList.add('iv'); const n = el.animate([{ '--k': a }, { '--k': b }], { duration: ms, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'forwards' }); return n.finished.then(() => { if (b === '10px') { el.classList.remove('iv'); n.cancel(); } }).catch(() => {}); };
  const kad = pz => ['.sd', '.sm'].map(s => $(s, pz)), zen = w => { const l = L.zenklas; l.dydis(); if (l.w) l.rodyk(zenklas(w, .13, .77, true), 520); };
  perziura({
    turinys(w, pz) { if (pz.open) zen(w); },
    atidaryti(a, f, pz) { kad(pz).forEach(e => isr(e, '1px', '10px', 620)); },
    async pirmyn(d, pz, c) { if (!c) await Promise.all(kad(pz).map(e => isr(e, '9px', '1px', 180))); },
    atvyko(d, pz, c) { kad(pz).forEach(e => { e.getAnimations().forEach(x => x.cancel()); if (!c) isr(e, '1px', '10px', 480); }); },
  });
  const pz = $('.pz'), kuris = () => D.find(x => x.name === $('h2', pz).textContent); new MutationObserver(() => { if (pz.open) { L.zenklas.dydis(); L.zenklas.g = null; zen(kuris()); } }).observe(pz, { attributes: true, attributeFilter: ['open'] }); if (pz.open) zen(kuris());
})();
