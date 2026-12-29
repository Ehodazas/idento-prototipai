// Bendra F krypčių logika (pagrindas – E2 ir D4): kaladė, trijų pakopų peržiūra, vienas iframe tik paprašius, adresas, fokusas, klaviatūra, forma.
// Išvaizdą ir judesį kiekviena kryptis aprašo pati per „judesys“ ir kalade(…, piešti).
(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const J = JSON.parse($('#duomenys').textContent), D = J.works, t = J.t, K = J.up + 'd4/ekranai/';
  const small = matchMedia('(max-width: 759px)'), calm = matchMedia('(prefers-reduced-motion: reduce)');

  function perziura(judesys = {}) {
    const pz = $('.pz'), box = $('.gyva', pz), pora = $('.pora', pz), fr = $('.fr', box), note = $('.nt', box);
    let at = 0, live = false, width = 1440, f = null, timer = 0, opener = null, direct = false, busy = false;
    const W = () => D[at], tile = id => $(`#darbai [data-id="${id}"] [data-open]`) || $(`[data-open="${id}"]`);
    const pics = (el, base, ws, sizes) => { const s = x => ws.map(n => `${K}${base}-${n}.${x} ${n}w`).join(', '), so = $('source', el), im = $('img', el); so.sizes = im.sizes = sizes; so.srcset = s('avif'); im.srcset = s('webp'); im.src = `${K}${base}-${ws[1]}.webp`; el.style.background = `url("${K}${base}-${ws[0]}.webp") 0 0 / cover`; return im; };
    const fit = () => { if (!f) return; const w = fr.parentElement.clientWidth, h = fr.clientHeight, s = Math.min(1, w / width); fr.style.width = width * s + 'px'; f.style.cssText = `width:${width}px;height:${h / s}px;transform:scale(${s})`; $$('[data-w]', pz).forEach(b => b.setAttribute('aria-pressed', +b.dataset.w === width)); };
    const stop = () => { clearTimeout(timer); if (f) { f.src = 'about:blank'; f.remove(); f = null; } note.textContent = ''; };
    const start = () => { stop(); width = small.matches ? 390 : 1440; f = document.createElement('iframe'); f.title = `${W().name}: ${t.liveT}`; f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups'); f.referrerPolicy = 'no-referrer'; note.textContent = t.load; f.onload = () => { clearTimeout(timer); note.textContent = ''; }; timer = setTimeout(() => { note.textContent = t.slow; }, 9000); f.src = W().url; fr.append(f); fit(); };
    const mode = v => { live = v && !!W().url; pz.dataset.v = live ? 'live' : 'kadrai'; box.hidden = !live; pora.hidden = live; if (live) start(); else stop(); };
    function fill(i) {
      at = (i + D.length) % D.length; const w = W(), set = (k, v) => $$(`[data-t="${k}"]`, pz).forEach(e => { e.textContent = v; });
      ['name', 'kind', 'sector', 'status', 'text', 'access'].forEach(k => set(k, w[k])); set('nr', `${at + 1} ${t.of} ${D.length}`); set('h', w.url ? t.tries : t.built);
      $('[data-t="access"]', pz).hidden = !w.access; $('[data-try]', pz).replaceChildren(...w.try.map(x => Object.assign(document.createElement('li'), { textContent: x })));
      $('[data-visit]', pz).hidden = $('[data-live]', pz).hidden = !w.url; if (w.url) $('[data-visit]', pz).href = w.url; $('[data-page]', pz).href = w.page;
      pz.style.setProperty('--sp', w.spalva); pz.style.setProperty('--po', w.popierius); pz.style.setProperty('--sv', w.sviesa);
      const d = pics($('.sd', pz), w.d, [480, 960, 1600], pz.dataset.sd), m = pics($('.sm', pz), w.m, [240, 480, 720], pz.dataset.sm); d.alt = `${w.name}: ${t.altD || ''}`; m.alt = `${w.name}: ${t.altM || ''}`;
      mode(false); if (pz.open) history.replaceState(history.state, '', `#${w.id}`); judesys.turinys?.(w, pz);
      return Promise.race([Promise.all([d, m].map(x => x.decode().catch(() => {}))), new Promise(r => setTimeout(r, 90))]);
    }
    async function go(dir) { if (busy) return; busy = true; try { await judesys.pirmyn?.(dir, pz, calm.matches); await fill(at + dir); await judesys.atvyko?.(dir, pz, calm.matches); } finally { busy = false; } }
    async function open(id, from, push = true, now = false) {
      if (pz.open) return; opener = from; direct = !push; await fill(Math.max(0, D.findIndex(w => w.id === id))); if (pz.open) return;
      if (push) history.pushState({ darbas: id }, '', `#${id}`); const im = from && ($('img', from.closest('[data-id]') || from) || from), a = im?.getBoundingClientRect(); pz.showModal(); $('.lap', pz).scrollTop = 0; $('h2', pz).focus({ preventScroll: true });
      if (now) mode(true); if (!calm.matches) judesys.atidaryti?.(a, from, pz);
    }
    function close(back = true) {
      if (!pz.open) return; const same = opener?.closest('[data-id]')?.dataset.id === W().id || !tile(W().id), target = same ? opener : tile(W().id), s = $('.sd', pz).getBoundingClientRect(), was = live;
      stop(); pz.close(); const r = target?.getBoundingClientRect(); if (r && (direct || r.bottom < 60 || r.top > innerHeight - 60)) target.scrollIntoView({ block: 'center', behavior: 'instant' });
      target?.focus({ preventScroll: true }); if (!calm.matches && !was) judesys.uzdaryti?.(s, target, pz);
      direct = false; if (back) { if (history.state?.darbas) history.back(); else history.replaceState(null, '', location.pathname + location.search); }
    }
    document.addEventListener('click', e => { const o = e.target.closest('[data-open]'); if (o && !(e.ctrlKey || e.metaKey || e.shiftKey || e.button) && !e.defaultPrevented) { e.preventDefault(); open(o.dataset.open, o, true, 'iskart' in o.dataset); } });
    history.scrollRestoration = 'manual'; addEventListener('pagehide', () => { history.scrollRestoration = 'auto'; });
    addEventListener('popstate', () => { if (pz.open) close(false); });
    pz.addEventListener('cancel', e => { e.preventDefault(); close(); }); pz.addEventListener('click', e => { if (e.target === pz) close(); });
    $('[data-x]', pz).onclick = () => close(); $$('[data-go]', pz).forEach(b => { b.onclick = () => go(+b.dataset.go); });
    $('[data-live]', pz).onclick = () => { mode(true); $('.lap', pz).scrollTo({ top: 0 }); $('.plotis button', pz).focus({ preventScroll: true }); }; $('[data-kadrai]', pz).onclick = () => { mode(false); $('[data-live]', pz).focus({ preventScroll: true }); };
    $$('[data-w]', pz).forEach(b => { b.onclick = () => { width = +b.dataset.w; fit(); }; }); addEventListener('resize', fit); $('.leap', pz).onclick = () => $('[data-visit]', pz).focus();
    pz.addEventListener('keydown', e => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k && !live) { e.preventDefault(); go(k); } });
    const st = $('.scena', pz); let x0 = null, y0 = 0; st.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
    st.addEventListener('touchend', e => { if (x0 === null || live) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) go(dx < 0 ? 1 : -1); });
    const h = location.hash.slice(1); if (D.some(w => w.id === h)) open(h, tile(h), false);
    return { open, close, go };
  }

  // Kaladė: vienas skaičius c (kuris darbas atverstas). Pelė atverčia užvedus, pirštas – braukiant, mygtukai ir klaviatūra – po vieną.
  function kalade(piesti, o = {}) {
    const el = $('.kal'); if (!el) return; const ul = $('ul', el), li = [...ul.children], n = li.length, fine = matchMedia('(hover:hover) and (pointer:fine)');
    let c = Math.min(+el.dataset.c, n - 1), to = c, raf = 0, last = 0, x0 = null, y0 = 0, c0 = 0, moved = false, act = -1; const kn = $('[data-kn]'), kk = $('[data-kk]');
    const paint = () => { li.forEach((e, i) => { const d = i - c, a = Math.max(0, 1 - Math.abs(d)); e.style.setProperty('--d', d.toFixed(4)); e.style.setProperty('--a', a.toFixed(4)); }); const i = Math.max(0, Math.min(n - 1, Math.round(to))); if (i !== act) { act = i; li.forEach((e, j) => e.classList.toggle('akt', j === i)); const w = D.find(x => x.id === li[i].dataset.id); if (kn) { kn.textContent = w.name; kk.textContent = w.kind; } $$('[data-rod]').forEach(e => e.classList.toggle('akt', e.dataset.rod === w.id)); piesti?.(w, i, c); } o.kadras?.(c); };
    const tick = now => { const dt = Math.min(40, now - (last || now - 16)); last = now; c += (to - c) * (1 - Math.exp(-dt / (o.tau || 110))); if (Math.abs(to - c) < .002) { c = to; raf = 0; last = 0; paint(); return; } paint(); raf = requestAnimationFrame(tick); };
    const set = (v, now) => { to = Math.max(0, Math.min(n - 1, v)); if (now || calm.matches) { cancelAnimationFrame(raf); raf = 0; c = to; paint(); } else { paint(); if (!raf) { last = 0; raf = requestAnimationFrame(tick); } } };
    paint(); const step = o.step || (() => el.clientWidth / n);
    ul.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse' || x0 !== null) return; const i = li.indexOf(e.target.closest('li')); if (i >= 0) set(i); });
    el.addEventListener('pointerdown', e => { if (e.button) return; x0 = e.clientX; y0 = e.clientY; c0 = to; moved = false; });
    addEventListener('pointermove', e => { if (x0 === null) return; const dx = e.clientX - x0; if (!moved && Math.abs(dx) < 7) return; moved = true; set(c0 - dx / step() * (o.dir || 1)); });
    const end = () => { if (x0 === null) return; x0 = null; if (moved) { set(Math.round(to)); setTimeout(() => { moved = false; }, 60); } }; addEventListener('pointerup', end); addEventListener('pointercancel', end);
    el.addEventListener('dragstart', e => e.preventDefault()); el.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    ul.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) set(li.indexOf(e.target.closest('li')), true); });
    $$('[data-step]').forEach(b => { b.onclick = () => set((Math.round(to) + +b.dataset.step + n) % n); });
    $$('[data-rod]').forEach(e => { e.addEventListener('pointerenter', () => fine.matches && set(li.findIndex(x => x.dataset.id === e.dataset.rod))); e.addEventListener('focus', () => set(li.findIndex(x => x.dataset.id === e.dataset.rod), true)); });
    return { set, get c() { return c; }, li };
  }

  // meniu ir forma
  const mn = $('#meniu'); mn?.addEventListener('beforetoggle', e => { const on = e.newState === 'open'; $$('main,footer,.virs,.skip').forEach(x => { x.inert = on; }); }); mn?.addEventListener('click', e => { if (e.target.closest('a')) mn.hidePopover(); }); matchMedia('(min-width: 1000px)').addEventListener('change', e => { if (e.matches && mn?.matches(':popover-open')) mn.hidePopover(); });
  const form = $('form'); if (form) {
    $('.btn', form).disabled = false; // be JavaScript forma nesiunčiama, kad adresas nepatektų į URL
    const check = (el, ok) => { el.setAttribute('aria-invalid', !ok); $(`#${el.id}-e`).textContent = ok ? '' : el.dataset.e; return ok; }, rule = { msg: v => v.length > 4, mail: v => /^\S+@\S+\.\S{2,}$/.test(v) };
    form.addEventListener('submit', e => { e.preventDefault(); const s = $('.status', form); s.textContent = ''; const bad = Object.keys(rule).filter(k => !check(form.elements[k], rule[k](form.elements[k].value.trim()))); if (bad.length) form.elements[bad[0]].focus(); else s.textContent = s.dataset.ok; });
    form.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') check(e.target, rule[e.target.name](e.target.value.trim())); });
  }
  window.IDENTO = { perziura, kalade, D, J, K, small, calm, $, $$ };
})();
