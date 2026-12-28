// Bendra darbo peržiūra (dialog), užklausos forma. Kiekviena kryptis naudoja tą patį veikimą.
(() => {
  const D = JSON.parse(document.getElementById('darbai-json').textContent), $ = (s, e = document) => e.querySelector(s);
  const pz = $('.pz'), calm = matchMedia('(prefers-reduced-motion: reduce)'), v = $('.pz-v', pz), im = { d: $('.pz-d', pz), m: $('.pz-m', pz) };
  let at = 0, from = null;
  const src = (w, k) => `${D.base}darbai/${w.img}-${k}-${k === 'd' ? 1600 : 720}.webp`;
  function fill(i) {
    at = (i + D.works.length) % D.works.length; const w = D.works[at];
    $('#pz-n').textContent = w.name; $('.pz-s', pz).textContent = `${w.sector}. ${D.demo}`; $('.pz-t', pz).textContent = w.text; $('.pz-l', pz).innerHTML = w.live;
    for (const k of ['d', 'm']) { im[k].src = src(w, k); im[k].alt = `${w.name}: ${k === 'd' ? D.altD : D.altM}`; }
  }
  const view = k => { v.dataset.v = k; pz.querySelectorAll('.pz-sw button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === k)); };
  async function open(id, opener) {
    from = opener; fill(D.works.findIndex(w => w.id === id)); view('d');
    const imgs = r => [...(r?.querySelectorAll('img') || [])].filter(i => i.checkVisibility()); const thumb = imgs(opener)[0] || imgs(opener.closest('[data-work]'))[0];
    const show = () => { pz.showModal(); $('#pz-n').focus({ preventScroll: true }); };
    if (!document.startViewTransition || calm.matches || !thumb) return show();
    await Promise.race([im.d.decode().catch(() => {}), new Promise(r => setTimeout(r, 250))]);
    if (pz.open) return;
    thumb.style.viewTransitionName = 'darbas'; pz.classList.add('vt');
    const t = document.startViewTransition(() => { thumb.style.viewTransitionName = ''; im.d.style.viewTransitionName = 'darbas'; show(); });
    t.finished.finally(() => { im.d.style.viewTransitionName = ''; pz.classList.remove('vt'); });
  }
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]');
    if (o && !e.defaultPrevented && !(e.ctrlKey || e.metaKey || e.shiftKey)) { e.preventDefault(); open(o.dataset.open, o); }
  });
  $('.pz-x', pz).onclick = () => pz.close();
  pz.addEventListener('click', e => { if (e.target === pz) pz.close(); });
  pz.addEventListener('close', () => {
    const id = D.works[at].id; document.dispatchEvent(new CustomEvent('perziura:uzdaryta', { detail: id }));
    // jei peržiūroje pasirinktas kitas darbas, fokusas grįžta prie jo, ne prie paslėpto mygtuko
    const back = from?.dataset.open === id && from.checkVisibility({ visibilityProperty: true }) ? from : [...document.querySelectorAll(`[data-open="${id}"]`)].find(e => e.checkVisibility({ visibilityProperty: true }));
    back?.focus({ preventScroll: true });
  });
  pz.querySelectorAll('[data-go]').forEach(b => b.onclick = () => fill(at + +b.dataset.go));
  pz.querySelectorAll('.pz-sw button').forEach(b => b.onclick = () => view(b.dataset.v));
  pz.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); fill(at + d); } });

  const f = $('[data-form]');
  if (f) {
    const check = (el, ok, text) => { el.setAttribute('aria-invalid', !ok); $(`#${el.id}-e`).textContent = ok ? '' : text; return ok; };
    const run = { msg: el => check(el, el.value.trim().length > 4, f.dataset.emsg), mail: el => check(el, /^\S+@\S+\.\S{2,}$/.test(el.value.trim()), f.dataset.email) };
    f.addEventListener('submit', e => {
      e.preventDefault(); $('.status', f).textContent = '';
      const bad = ['msg', 'mail'].filter(k => !run[k](f.elements[k]));
      if (bad.length) f.elements[bad[0]].focus(); else $('.status', f).textContent = f.dataset.ok;
    });
    f.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') run[e.target.name](e.target); });
  }
})();
