// IDENTO D4. Trys lygiai: kolekcija → padidinta pora → gyva svetainė (daugiausia vienas iframe, uždarius iškraunamas).
(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), small = matchMedia('(max-width: 759px)');
  // meniu
  const tog = $('.tog'), menu = $('.menu');
  const setMenu = on => { menu.classList.toggle('on', on); tog.setAttribute('aria-expanded', on); tog.textContent = on ? tog.dataset.x : tog.dataset.o; document.body.classList.toggle('menu-on', on); $$('main,footer,.skip').forEach(e => { e.inert = on; }); };
  tog.onclick = () => setMenu(tog.getAttribute('aria-expanded') !== 'true');
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && tog.getAttribute('aria-expanded') === 'true') { setMenu(false); tog.focus(); } });
  matchMedia('(min-width: 760px)').addEventListener('change', e => e.matches && setMenu(false));

  // gyva svetainė: tikras 1440 arba 390 px plotis, sumažintas iki turimos vietos
  function mountLive(box, w, T) {
    const fr = $('.fr', box), note = $('.nt', box); let f = null, mode = small.matches ? 390 : 1440, timer = 0;
    const fit = () => { if (!f) return; const W = box.clientWidth - 2 * parseFloat(getComputedStyle(box).paddingLeft), H = fr.clientHeight, s = Math.min(1, W / mode); fr.style.width = mode * s + 'px'; f.style.cssText = `width:${mode}px;height:${H / s}px;transform:scale(${s})`; $$('[data-w]', box).forEach(b => b.setAttribute('aria-pressed', +b.dataset.w === mode)); };
    const start = () => { stop(); f = document.createElement('iframe'); f.title = `${w.name}: ${T.liveTitle}`; f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups'); f.referrerPolicy = 'no-referrer'; note.textContent = T.loading; f.onload = () => { clearTimeout(timer); note.textContent = ''; }; timer = setTimeout(() => note.textContent = T.slow, 9000); f.src = w.url; fr.append(f); fit(); };
    const stop = () => { clearTimeout(timer); if (f) { f.src = 'about:blank'; f.remove(); f = null; } note.textContent = ''; };
    $$('[data-w]', box).forEach(b => b.onclick = () => { mode = +b.dataset.w; fit(); });
    addEventListener('resize', fit); return { start, stop, fit, on: () => !!f };
  }
  const data = $('#duomenys'), D = data && JSON.parse(data.textContent);
  // projekto puslapis
  const lv = $('.lv[data-id]');
  if (lv) { const w = D.works.find(x => x.id === lv.dataset.id), box = $('.pz-v', lv), L = mountLive(box, w, D.t), b = $('.start', lv); b.onclick = () => { box.hidden = false; b.hidden = true; L.start(); $('[data-w]', box).focus({ preventScroll: true }); }; }

  // peržiūra
  const pz = $('.pz');
  if (pz) {
    const V = $('.pz-v', pz), pair = $('.pr', V), ex = $('.ex', V), lb = $('.pz-live', V), strip = $('.pz-o ul', pz); let at = 0, from = null, list = [], L = null;
    const pics = (el, base, sizes) => { const [av, im] = [$('source', el), $('img', el)], ws = el.classList.contains('i') ? [240, 480, 720] : [480, 960, 1600], set = x => ws.map(n => `${D.base}ekranai/${base}-${n}.${x} ${n}w`).join(', '); av.srcset = set('avif'); av.sizes = im.sizes = sizes; im.srcset = set('webp'); im.src = `${D.base}ekranai/${base}-${ws[1]}.webp`; return im; };
    // kol didesnis kadras atsisiunčia, matomas jau įkeltas mažasis
    const under = (el, id, k) => { const t = $(`[data-id="${id}"] .pr .${k} img`); el.style.background = t?.currentSrc ? `url("${t.currentSrc}") 0 0 / cover` : ''; };
    const mode = m => { const live = m === 'live'; $$('.pz-m button', pz).forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m)); ex.hidden = live; lb.hidden = !live; if (live) L.start(); else L?.stop(); };
    const dev = k => { V.dataset.e = k; $$('.dv button', V).forEach(b => b.setAttribute('aria-pressed', b.dataset.e === k)); };
    function fill(i) {
      at = (i + list.length) % list.length; const w = list[at], T = D.t; L?.stop(); if (pz.open) history.replaceState(history.state, '', `#${w.id}`);
      $('#pz-n').textContent = w.name; $('.pz-s', pz).textContent = `${w.sector}. ${w.status}`; $('.pz-t', pz).textContent = w.text;
      $('.pz-f', pz).replaceChildren(...w.try.map(x => Object.assign(document.createElement('li'), { textContent: x })));
      const m = pics($('.i', pair), w.m, '(min-width:760px) 280px, 62vw'), d = pics($('.d', pair), w.d, '(min-width:760px) 960px, 94vw'); pair.classList.toggle('flip', !!tile(w.id)?.classList.contains('flip')); under($('.i', pair), w.id, 'i'); under($('.d', pair), w.id, 'd'); m.alt = `${w.name}: ${T.altM}`; d.alt = `${w.name}: ${T.altD}`;
      const v = $('.pz-go', pz), ac = $('.pz-ac', pz); v.hidden = !w.url; if (w.url) v.href = w.url; ac.textContent = w.access || ''; ac.hidden = !w.access; $('.pz-pg', pz).href = w.page; $('.pz-m', pz).hidden = !w.url; $('.pz-h', pz).textContent = w.url ? T.tryIt : T.built;
      L = w.url ? mountLive(lb, w, T) : null; mode('foto'); dev(small.matches ? 'm' : 'd');
      $$('button', strip).forEach((b, n) => b.setAttribute('aria-current', n === at)); const c = strip.children[at]; strip.scrollTo({ left: c.offsetLeft - strip.offsetLeft - strip.clientWidth / 2 + c.offsetWidth / 2, behavior: calm.matches ? 'auto' : 'smooth' });
      return Promise.all([m, d].map(x => x.decode().catch(() => {})));
    }
    const tile = id => $(`.wk[data-id="${id}"],.arc li[data-id="${id}"]`), one = () => small.matches ? (V.dataset.e === 'm' ? '.i' : '.d') : null;
    const part = r => { const k = one(); return r && (k ? $(k, r) : r); }, seen = r => r.width > 0 && r.bottom > 0 && r.top < innerHeight;
    // pora auga iš savo vietos kolekcijoje ir grįžta į ją: FLIP su kopija, juda tik transform
    let run = null, direct = false;
    function fly(node, a, b, host, hide) {
      run?.finish(); const c = node.cloneNode(true); c.removeAttribute('id'); c.setAttribute('aria-hidden', 'true'); $$('img', c).forEach(x => x.alt = ''); c.className += ' fly'; c.style.cssText = `left:${b.left}px;top:${b.top}px;width:${b.width}px;height:${b.height}px`;
      host.append(c); hide.style.visibility = 'hidden';
      run = c.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})` }, { transform: 'none' }], { duration: 440, easing: 'cubic-bezier(.77,0,.175,1)' });
      run.onfinish = run.oncancel = () => { c.remove(); hide.style.visibility = ''; run = null; };
    }
    async function open(id, opener, push = true) {
      from = opener; direct = !push; list = $$('.wk[data-id],.arc li[data-id]').filter(e => !e.hidden).map(e => D.works.find(w => w.id === e.dataset.id)); if (!list.length) list = D.works;
      strip.replaceChildren(...list.map((w, n) => { const li = document.createElement('li'), b = document.createElement('button'), i = new Image(480, 300); b.type = 'button'; b.setAttribute('aria-label', w.name); i.src = `${D.base}ekranai/${w.d}-480.webp`; i.alt = ''; i.loading = 'lazy'; b.append(i); b.onclick = () => fill(n); li.append(b); return li; }));
      await Promise.race([fill(Math.max(0, list.findIndex(w => w.id === id))), new Promise(r => setTimeout(r, 60))]);
      if (pz.open) return; if (push) history.pushState({ darbas: id }, '', `#${id}`);
      const t = part($('.pr', tile(id) || document.body)), a = t?.getBoundingClientRect(); pz.showModal(); pz.scrollTop = 0; $('#pz-n').focus({ preventScroll: true });
      const to = part(pair); if (t && !calm.matches && seen(a)) fly(t, a, to.getBoundingClientRect(), pz, to);
    }
    function close(back = true) {
      if (!pz.open) return; run?.finish(); const id = list[at].id, li = tile(id), b = part(pair).getBoundingClientRect(), live = L?.on(); L?.stop(); pz.close();
      if (li && !li.hidden) { const r = li.getBoundingClientRect(); if (direct || r.bottom < 80 || r.top > innerHeight - 80) li.scrollIntoView({ block: 'center', behavior: 'instant' }); }
      const t = li && part($('.pr', li));
      if (t && !calm.matches) { const veil = document.createElement('div'); veil.className = 'veil'; document.body.append(veil); veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: 'ease-out' }).onfinish = () => veil.remove(); const a = t.getBoundingClientRect(); if (seen(a) && b.width && !live) fly(t, b, a, document.body, t); }
      ((li && $('[data-open]', li)) || from)?.focus({ preventScroll: true }); direct = false; if (back) { if (history.state?.darbas) history.back(); else history.replaceState(null, '', location.pathname + location.search); }
    }
    document.addEventListener('click', e => { const o = e.target.closest('[data-open]'); if (o && !(e.ctrlKey || e.metaKey || e.shiftKey || e.button)) { e.preventDefault(); open(o.dataset.open, o); } });
    history.scrollRestoration = 'manual'; addEventListener('popstate', () => { if (pz.open) close(false); }); addEventListener('pagehide', () => { history.scrollRestoration = 'auto'; });
    pz.addEventListener('cancel', e => { e.preventDefault(); close(); }); pz.addEventListener('click', e => { if (e.target === pz) close(); });
    $('.pz-x', pz).onclick = () => close(); $$('.pz-m button', pz).forEach(b => b.onclick = () => mode(b.dataset.m)); $$('.dv button', V).forEach(b => b.onclick = () => dev(b.dataset.e));
    $('.leap', pz).onclick = () => $('.pz-go', pz).focus();
    pz.addEventListener('keydown', e => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k && !L?.on()) { e.preventDefault(); fill(at + k); } });
    const h = location.hash.slice(1); if (h && D.works.some(w => w.id === h) && $(`[data-id="${h}"]`)) open(h, $(`[data-id="${h}"] [data-open]`), false);
  }
  // archyvo filtrai
  const F = $('.flt');
  if (F) F.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const f = b.dataset.f; $$('button', F).forEach(x => x.setAttribute('aria-pressed', x === b)); let n = 0; $$('.arc li').forEach(li => { li.hidden = !(f === 'all' || li.dataset.type === f || li.dataset.status === f); n += !li.hidden; }); $('.cnt').textContent = `${F.dataset.found}: ${n}`; });
  // forma
  const f = $('[data-form]');
  if (f) {
    const check = (el, ok, t) => { el.setAttribute('aria-invalid', !ok); $(`#${el.id}-e`).textContent = ok ? '' : t; return ok; };
    const run = { msg: el => check(el, el.value.trim().length > 4, f.dataset.emsg), mail: el => check(el, /^\S+@\S+\.\S{2,}$/.test(el.value.trim()), f.dataset.email) };
    f.addEventListener('submit', e => { e.preventDefault(); $('.status', f).textContent = ''; const bad = ['msg', 'mail'].filter(k => !run[k](f.elements[k])); if (bad.length) f.elements[bad[0]].focus(); else $('.status', f).textContent = f.dataset.ok; });
    f.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') run[e.target.name](e.target); });
  }
})();
