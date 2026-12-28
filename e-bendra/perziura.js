// Bendra E krypčių logika (perimta iš D4): peržiūra su adresu, vienas iframe tik paprašius, fokusas, klaviatūra, forma.
// Išvaizdą ir judesį kiekviena kryptis aprašo pati per „judesys“ funkcijas.
window.perziura = (judesys = {}) => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const D = JSON.parse($('#duomenys').textContent), pz = $('.pz'), small = matchMedia('(max-width: 759px)'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const box = $('.gyva', pz), fr = $('.fr', box), note = $('.nt', box);
  let at = 0, view = 'd', width = 1440, f = null, timer = 0, opener = null, direct = false, busy = null;
  const W = () => D[at], tile = id => $(`#darbai [data-id="${id}"]`);
  const pics = (el, base, ws, sizes) => { const s = x => ws.map(n => `../d4/ekranai/${base}-${n}.${x} ${n}w`).join(', '), so = $('source', el), im = $('img', el); so.sizes = im.sizes = sizes; so.srcset = s('avif'); im.srcset = s('webp'); im.src = `../d4/ekranai/${base}-${ws[1]}.webp`; return im; };
  const fit = () => { if (!f) return; const w = fr.parentElement.clientWidth, h = fr.clientHeight, s = Math.min(1, w / width); fr.style.width = width * s + 'px'; f.style.cssText = `width:${width}px;height:${h / s}px;transform:scale(${s})`; $$('[data-w]', pz).forEach(b => b.setAttribute('aria-pressed', +b.dataset.w === width)); };
  const stop = () => { clearTimeout(timer); if (f) { f.src = 'about:blank'; f.remove(); f = null; } note.textContent = ''; };
  const start = () => { stop(); width = small.matches ? 390 : 1440; f = document.createElement('iframe'); f.title = `${W().name}: gyva svetainė`; f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups'); f.referrerPolicy = 'no-referrer'; note.textContent = 'Svetainė kraunama…'; f.onload = () => { clearTimeout(timer); note.textContent = ''; }; timer = setTimeout(() => { note.textContent = 'Svetainė kraunasi ilgai. Galite atidaryti ją naujame skirtuke.'; }, 9000); f.src = W().url; fr.append(f); fit(); };
  const show = v => { view = v; pz.dataset.v = v; $$('[data-view]', pz).forEach(b => b.setAttribute('aria-pressed', b.dataset.view === v)); box.hidden = v !== 'live'; if (v === 'live') { if (!f) start(); } else stop(); judesys.vaizdas?.(v, pz); };
  function fill(i) {
    at = (i + D.length) % D.length; const w = W(); stop();
    const set = (k, t) => $$(`[data-t="${k}"]`, pz).forEach(e => { e.textContent = t; });
    set('name', w.name); set('sector', w.sector); set('status', w.status); set('text', w.text); set('detale', w.detale); set('nr', `${at + 1} iš ${D.length}`); set('h', w.url ? 'Ką išbandyti' : 'Kas joje sukurta'); set('access', w.access || '');
    $('[data-t="access"]', pz).hidden = !w.access; $('[data-try]', pz).replaceChildren(...w.try.map(x => Object.assign(document.createElement('li'), { textContent: x })));
    $$('[data-visit]', pz).forEach(a => { a.hidden = !w.url; if (w.url) a.href = w.url; }); $$('[data-view="live"]', pz).forEach(b => { b.hidden = !w.url; });
    const d = pics($('.sd', pz), w.d, [480, 960, 1600], pz.dataset.sd), m = pics($('.sm', pz), w.m, [240, 480, 720], pz.dataset.sm); d.alt = `${w.name}: pirmas ekranas kompiuteryje`; m.alt = `${w.name}: pirmas ekranas telefone`;
    // kol didelis kadras atsisiunčia, matomas mažasis
    [['.sd', w.d, 480], ['.sm', w.m, 240]].forEach(([s, b, n]) => { $(s, pz).style.background = `url("../d4/ekranai/${b}-${n}.webp") 0 0 / cover`; });
    show(small.matches && pz.dataset.pirmas !== 'd' ? 'm' : 'd'); if (pz.open) history.replaceState(history.state, '', `#${w.id}`); judesys.turinys?.(w, pz, D, at);
    return Promise.race([Promise.all([d, m].map(x => x.decode().catch(() => {}))), new Promise(r => setTimeout(r, 90))]);
  }
  async function go(dir) { if (busy) return; busy = true; try { await judesys.pirmyn?.(dir, pz, calm.matches); await fill(at + dir); await judesys.atvyko?.(dir, pz, calm.matches); } finally { busy = null; } }
  async function open(id, from, push = true) {
    if (pz.open) return; opener = from; direct = !push; await fill(Math.max(0, D.findIndex(w => w.id === id))); if (pz.open) return;
    if (push) history.pushState({ darbas: id }, '', `#${id}`); const a = from?.getBoundingClientRect(); pz.showModal(); pz.scrollTop = 0; $('h2', pz).focus({ preventScroll: true });
    if (!calm.matches) judesys.atidaryti?.(a, from, pz);
  }
  function close(back = true) {
    if (!pz.open) return; const li = tile(W().id), live = view === 'live', same = opener && opener.closest('[data-id]')?.dataset.id === W().id, target = same ? opener : (li && $('[data-open]', li)) || opener;
    const s = $(view === 'm' ? '.sm' : '.sd', pz).getBoundingClientRect(); stop(); pz.close();
    const r = target?.getBoundingClientRect(); if (r && (direct || r.bottom < 60 || r.top > innerHeight - 60)) target.scrollIntoView({ block: 'center', behavior: 'instant' });
    target?.focus({ preventScroll: true }); if (!calm.matches && !live) judesys.uzdaryti?.(s, target, pz);
    direct = false; if (back) { if (history.state?.darbas) history.back(); else history.replaceState(null, '', location.pathname + location.search); }
  }
  document.addEventListener('click', e => { const o = e.target.closest('[data-open]'); if (o && !(e.ctrlKey || e.metaKey || e.shiftKey || e.button) && !e.defaultPrevented) { e.preventDefault(); open(o.dataset.open, o); } });
  history.scrollRestoration = 'manual'; addEventListener('pagehide', () => { history.scrollRestoration = 'auto'; });
  addEventListener('popstate', () => { if (pz.open) close(false); });
  pz.addEventListener('cancel', e => { e.preventDefault(); close(); }); pz.addEventListener('click', e => { if (e.target === pz) close(); });
  $$('[data-x]', pz).forEach(b => { b.onclick = () => close(); }); $$('[data-go]', pz).forEach(b => { b.onclick = () => go(+b.dataset.go); });
  $$('[data-view]', pz).forEach(b => { b.onclick = () => show(b.dataset.view); }); $$('[data-w]', pz).forEach(b => { b.onclick = () => { width = +b.dataset.w; fit(); }; }); addEventListener('resize', fit);
  $('.leap', pz).onclick = () => $('[data-visit]', pz).focus();
  pz.addEventListener('keydown', e => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k && view !== 'live' && !e.target.closest('input')) { e.preventDefault(); go(k); } });
  // braukimas pirštu per kadrus
  const st = $('.scena', pz); let x0 = null, y0 = 0; st.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
  st.addEventListener('touchend', e => { if (x0 === null || view === 'live') return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) go(dx < 0 ? 1 : -1); });
  const h = location.hash.slice(1); if (D.some(w => w.id === h)) open(h, $('[data-open]', tile(h)), false);
  // meniu: gimtasis popover, čia tik uždarymas paspaudus nuorodą
  const mn = $('#meniu'); mn?.addEventListener('click', e => { if (e.target.closest('a')) mn.hidePopover(); }); matchMedia('(min-width: 760px)').addEventListener('change', e => { if (e.matches && mn?.matches(':popover-open')) mn.hidePopover(); });
  const form = $('form'); $('.btn', form).disabled = false; // be JavaScript forma nesiunčiama, kad adresas nepatektų į URL
  const check = (el, ok) => { el.setAttribute('aria-invalid', !ok); $(`#${el.id}-e`).textContent = ok ? '' : el.dataset.e; return ok; }, rule = { msg: v => v.length > 4, mail: v => /^\S+@\S+\.\S{2,}$/.test(v) };
  form.addEventListener('submit', e => { e.preventDefault(); $('.status', form).textContent = ''; const bad = Object.keys(rule).filter(k => !check(form.elements[k], rule[k](form.elements[k].value.trim()))); if (bad.length) form.elements[bad[0]].focus(); else $('.status', form).textContent = 'Laukai užpildyti teisingai, bet prototipas užklausų nesiunčia.'; });
  form.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') check(e.target, rule[e.target.name](e.target.value.trim())); });
  return { D, open, close, go, calm, small };
};
