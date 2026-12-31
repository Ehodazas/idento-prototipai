// G2: telefonų eilė, peržiūra, naršymo istorija, filtrai, užklausos juodraštis, forma. Be bibliotekų.
(() => {
  // Safari neturi requestIdleCallback: visos dalys atvaizduojamos iškart, kad puslapio aukštis nesikeistų liečiant (gotchas 17)
  if (!('requestIdleCallback' in window)) document.documentElement.classList.add('visi');
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const J = JSON.parse($('#duomenys').textContent), D = J.w, t = J.t, SHOTS = J.up + 'ekranai/', EASE = 'cubic-bezier(.23,1,.32,1)';
  const small = matchMedia('(max-width: 759px)'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const byId = id => D.find(w => w.id === id);

  /* ---------- Telefonų eilė ---------- */
  const deck = $('.kal');
  if (deck) {
    const items = $$('li', deck), at = e => items.indexOf(e.target.closest('li')), pick = i => items.forEach((e, j) => e.classList.toggle('akt', i === j));
    if (!small.matches) pick(+deck.dataset.c);
    deck.addEventListener('pointerover', e => { if (at(e) >= 0 && e.pointerType === 'mouse') pick(at(e)); });
    deck.addEventListener('focusin', e => { if (at(e) >= 0) pick(at(e)); });
    deck.addEventListener('keydown', e => {
      const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key], next = at(e) >= 0 && items[at(e) + s];
      if (next) { e.preventDefault(); $('a', next).focus(); }
    });
    // telefone 4–6 vaizdai už ekrano ribų pirma atsiunčiami maži, o pilni – palietus eilę arba puslapiui įsikrovus
    const sharpen = () => $$('[sizes$=" 20vw"]', deck).forEach(e => { e.sizes = e.sizes.replace(' 20vw', ' 46vw'); });
    deck.addEventListener('touchstart', sharpen, { once: true, passive: true }); addEventListener('load', () => setTimeout(sharpen, 2500));
    deck.addEventListener('dragstart', e => e.preventDefault());
    if (small.matches && items[1] && !CSS.supports('scroll-initial-target', 'nearest')) {
      const ul = $('ul', deck); ul.scrollLeft = items[1].offsetLeft + items[1].offsetWidth / 2 - ul.clientWidth / 2;
    }
  }
  // Rodyklės horizontalioms eilėms: tik kai yra ką slinkti (CSS jas rodo tik turint pelę)
  $$('.rd').forEach(box => {
    const row = box.previousElementSibling, [prev, next] = $$('button', box);
    const update = () => {
      const max = row.scrollWidth - row.clientWidth;
      box.hidden = max < 5; prev.disabled = row.scrollLeft < 3; next.disabled = row.scrollLeft > max - 3;
    };
    const step = s => {
      const mid = row.scrollLeft + row.clientWidth / 2, c = [...row.children].map(e => e.offsetLeft - row.offsetLeft + e.offsetWidth / 2);
      const near = c.reduce((b, x, i) => Math.abs(x - mid) < Math.abs(c[b] - mid) ? i : b, 0), to = c[Math.max(0, Math.min(c.length - 1, near + s))];
      row.scrollTo({ left: to - row.clientWidth / 2, behavior: calm.matches ? 'instant' : 'smooth' });
    };
    prev.onclick = () => step(-1); next.onclick = () => step(1);
    row.addEventListener('scroll', update, { passive: true }); new ResizeObserver(update).observe(row); update();
  });

  /* ---------- Peržiūra ---------- */
  const pz = $('.pzr'), lp = $('.lp', pz), stage = $('.gv', pz), frame = $('.rem', stage), note = $('.nt', pz);
  const desk = $('.sc .da', pz), phone = $('.sc .ta', pz), info = $('.inf', pz);
  let list = D, cur = D[0], live = false, width = 1440, f = null, timer = 0, run = 0, opener = null, y0 = 0, busy = false, leaving = null;

  // naujas <picture> kiekvienam darbui: ankstesnio darbo vaizdas niekada nelieka po nauju pavadinimu, o kol kraunasi – neryški miniatiūra
  function shot(w, k, sizes) {
    const el = document.createElement('picture'), src = document.createElement('source'), im = new Image(), ws = k === 'd' ? [480, 960, 1600] : [240, 480, 720];
    const set = x => ws.map(n => `${SHOTS}${w[k]}-${n}.${x} ${n}w`).join(', ');
    el.style.backgroundImage = `url("${w['l' + k]}")`;
    src.type = 'image/avif'; src.sizes = im.sizes = sizes; src.srcset = set('avif');
    im.width = k === 'd' ? 1440 : 390; im.height = k === 'd' ? 900 : 800; im.alt = `${w.name}: ${k === 'd' ? t.altD : t.altM}`;
    im.srcset = set('webp'); im.src = `${SHOTS}${w[k]}-${ws[1]}.webp`; el.append(src, im); return el;
  }

  // Gyva svetainė: tikras dydis, kad būtų galima skaityti ir spausti. Mažinama tik kai ekranas siauresnis už mažiausią kompiuterio plotį.
  function fit() {
    if (!live) return;
    const s = getComputedStyle(stage), W = stage.clientWidth - parseFloat(s.paddingLeft) * 2, H = stage.clientHeight - parseFloat(s.paddingTop) * 2;
    const edge = small.matches ? 0 : 2 * parseFloat(getComputedStyle(frame).borderLeftWidth), w = W - edge, h = H - edge;
    const site = width === 390 ? (small.matches ? w : 390) : small.matches ? 1280 : Math.min(1600, Math.max(1024, w));
    const k = Math.min(1, w / site), high = width === 390 && !small.matches ? Math.min(844, h) : small.matches && width === 1440 ? Math.min(h, 800 * k) : h;
    frame.style.width = `${site * k + edge}px`; frame.style.height = `${high + edge}px`;
    if (f) f.style.cssText = `width:${site}px;height:${high / k}px;transform:${k < 1 ? `scale(${k})` : 'none'}`;
  }
  // Kitos kilmės iframe klaidos nepraneša, todėl adresas patikrinamas atskirai
  async function reachable(url) {
    const o = { credentials: 'omit', referrerPolicy: 'no-referrer' };
    try { return (await fetch(url, o)).ok; } catch { try { await fetch(url, { ...o, mode: 'no-cors' }); return true; } catch { return false; } }
  }
  function stop() { run++; clearTimeout(timer); if (f) { f.remove(); f = null; } note.textContent = ''; delete stage.dataset.b; }
  function start(w) {
    stop(); const mine = run, on = () => mine === run; width = w; pz.dataset.ir = w;
    $$('[data-w]', pz).forEach(b => b.setAttribute('aria-pressed', +b.dataset.w === w));
    // būsenos: kraunama | klaida – matomas tik ekranvaizdis; veikia – matoma tik svetainė. Abu kartu nerodomi niekada.
    stage.dataset.b = 'kraunama'; note.textContent = t.load;
    f = document.createElement('iframe'); f.title = `${cur.name}: ${t.liveT}`; f.referrerPolicy = 'no-referrer';
    f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups');
    frame.replaceChildren(shot(cur, w === 390 ? 'm' : 'd', w === 390 ? '390px' : '96vw'), f); fit();
    const loaded = new Promise(r => { f.onload = r; }), fail = () => { f.remove(); f = null; clearTimeout(timer); stage.dataset.b = 'klaida'; frame.dataset.z = t.fail; note.textContent = t.fail; };
    timer = setTimeout(() => { if (on()) note.textContent = t.slow; }, 9000);
    const check = reachable(cur.live); f.src = cur.live;
    check.then(ok => { if (on() && !ok) fail(); });
    Promise.all([loaded, check]).then(([, ok]) => {
      if (!on() || !ok) return;
      clearTimeout(timer); stage.dataset.b = 'veikia'; note.textContent = small.matches && w === 1440 ? t.tiny : '';
    });
  }
  function mode(v) {
    // perkrovus lieka ta pati būsena
    live = v && !!cur.live; if (pz.open && history.state?.darbas) history.replaceState({ darbas: cur.id, gyva: live }, '');
    pz.dataset.v = live ? 'live' : 'kadrai'; $('.gy', pz).hidden = stage.hidden = !live;
    if (live) start(small.matches ? 390 : 1440); else { stop(); frame.replaceChildren(); delete pz.dataset.ir; }
  }
  // Kol klaviatūra yra įterptoje svetainėje, Esc jos lango nepasiekia (naršyklių saugumo riba) – tai pasakoma
  addEventListener('blur', () => setTimeout(() => { if (f && document.activeElement === f && stage.dataset.b === 'veikia') note.textContent = t.esc; }));
  addEventListener('focus', () => setTimeout(() => { if (note.textContent === t.esc && document.activeElement !== f) note.textContent = ''; }));

  function fill(w) {
    cur = w; const set = (k, v) => $$(`[data-t="${k}"]`, pz).forEach(e => { e.textContent = v; });
    ['name', 'kind', 'sector', 'status', 'text'].forEach(k => set(k, w[k]));
    set('feat', w.live ? t.feat : t.feat0); set('nr', `${list.indexOf(w) + 1} ${t.of} ${list.length}`); $('.ej', pz).hidden = list.length < 2;
    set('access', w.access || w.note || ''); $('.pas0', pz).hidden = !(w.access || w.note);
    $('[data-f]', pz).replaceChildren(...w.feats.map(x => Object.assign(document.createElement('li'), { textContent: x })));
    $('[data-visit]', pz).hidden = $('[data-live]', pz).hidden = !w.live; if (w.live) $('[data-visit]', pz).href = w.live;
    $('[data-page]', pz).href = w.page; $('[data-ask]', pz).href = `${J.ask}?darbas=${w.id}`;
    pz.style.setProperty('--tn', w.tone); $$('.tel', pz).forEach(e => e.style.setProperty('--top', w.top));
    const d = shot(w, 'd', '(min-width:760px) 34vw, 72vw'), m = shot(w, 'm', '(min-width:760px) 9vw, 17vw');
    $('.dk', desk).replaceChildren(d); $('.ek', phone).replaceChildren(m); mode(false);
    return Promise.race([Promise.all([d, m].map(x => x.lastChild.decode().catch(() => {}))), new Promise(r => setTimeout(r, 90))]);
  }
  // Kaimyniniai darbai – tie patys, kuriuos lankytojas mato pagal pasirinktą filtrą
  function neighbours(w) {
    const v = $('.fil input:checked')?.value, some = v && v !== 'all' ? D.filter(x => x.type === v) : D;
    return some.includes(w) ? some : D;
  }
  async function go(s) {
    if (busy || list.length < 2) return; busy = true;
    try {
      const w = list[(list.indexOf(cur) + s + list.length) % list.length];
      history.replaceState(history.state && { darbas: w.id }, '', `#${w.id}`); await fill(w); if (calm.matches) return;
      desk.animate([{ transform: `translateX(${s * 22}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: EASE });
      phone.animate([{ transform: `translateX(${s * 110}%) rotate(${s * 9}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: EASE });
      info.animate([{ opacity: .2 }, { opacity: 1 }], { duration: 240 });
    } finally { busy = false; }
  }
  // push: naujas istorijos įrašas; now: iškart gyva svetainė
  async function open(w, from, push = true, now = false) {
    if (leaving) await leaving; if (pz.open || !w) return;
    list = neighbours(w); y0 = scrollY; opener = from || $$(`[data-open="${w.id}"]`).find(e => e.offsetWidth) || null;
    if (push) history.pushState({ darbas: w.id, gyva: now }, '', `#${w.id}`);
    const ready = fill(w), src = opener?.closest('[data-id]')?.querySelector('.tel'), a = from && src?.getBoundingClientRect();
    pz.showModal(); lp.scrollTop = 0; $('#pz-n').focus({ preventScroll: true }); if (now) mode(true); if (calm.matches) return;
    lp.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 }); if (!a?.width || now) return;
    const b = phone.getBoundingClientRect();
    phone.animate([{ transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width})` }, { transform: 'none' }], { duration: 520, easing: EASE });
    desk.animate([{ transform: 'translateY(6%) scale(.9)', opacity: 0 }, { opacity: 0, offset: .2 }, { transform: 'none', opacity: 1 }], { duration: 560, easing: EASE }); await ready;
  }
  // Uždarius grįžtama į tą pačią vietą ir prie to paties elemento, net jei viduje buvo perjungtas darbas
  function close() {
    if (!pz.open) return; stop(); pz.close(); opener?.focus({ preventScroll: true }); scrollTo({ top: y0, behavior: 'instant' });
    if (byId(location.hash.slice(1))) {
      if (history.state?.darbas) { leaving = new Promise(r => addEventListener('popstate', () => { leaving = null; r(); }, { once: true })); history.back(); }
      else history.replaceState(null, '', location.pathname + location.search);
    }
  }
  // Adresas yra vienintelis tiesos šaltinis: „Atgal“, „Pirmyn“, tiesioginė nuoroda ir perkrovimas visada rodo tą patį darbą
  function sync() {
    const w = byId(location.hash.slice(1));
    if (!w) return close();
    if (!pz.open) return open(w, null, false, !!history.state?.gyva);
    if (w !== cur) { list = neighbours(w); fill(w); }
  }
  addEventListener('popstate', sync);

  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (!o || e.ctrlKey || e.metaKey || e.shiftKey || e.button || e.defaultPrevented) return;
    e.preventDefault(); open(byId(o.dataset.open), o, true, 'iskart' in o.dataset);
  });
  pz.addEventListener('cancel', e => { e.preventDefault(); close(); }); pz.addEventListener('click', e => { if (e.target === pz) close(); });
  $('[data-x]', pz).onclick = close; $$('[data-go]', pz).forEach(b => { b.onclick = () => go(+b.dataset.go); });
  $$('[data-w]', pz).forEach(b => { b.onclick = () => { if (+b.dataset.w !== width || stage.dataset.b === 'klaida') start(+b.dataset.w); }; }); new ResizeObserver(() => requestAnimationFrame(fit)).observe(stage);
  $('[data-live]', pz).onclick = () => { mode(true); $('[data-w][aria-pressed=true]', pz).focus({ preventScroll: true }); };
  $('[data-kadrai]', pz).onclick = () => { mode(false); $('[data-live]', pz).focus({ preventScroll: true }); };
  $('.leap', pz).onclick = () => $('[data-x]', pz).focus();
  pz.addEventListener('keydown', e => {
    const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (s && !live) { e.preventDefault(); go(s); }
    if (e.key !== 'Tab') return;
    const q = $$('a[href],button', pz).filter(x => x.offsetWidth), a = document.activeElement;
    if (!e.shiftKey && a === q.at(-1)) { e.preventDefault(); q[0].focus(); } else if (e.shiftKey && (a === q[0] || a.id === 'pz-n')) { e.preventDefault(); q.at(-1).focus(); }
  });
  const sc = $('.sc', pz); let x1 = null, y1 = 0;
  sc.addEventListener('touchstart', e => { x1 = e.touches.length === 1 ? e.touches[0].clientX : null; y1 = e.touches[0].clientY; }, { passive: true });
  sc.addEventListener('touchend', e => {
    if (x1 === null || live) return; const dx = e.changedTouches[0].clientX - x1, dy = e.changedTouches[0].clientY - y1; x1 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > 1.5 * Math.abs(dy)) go(dx < 0 ? 1 : -1);
  });

  /* ---------- Kalba, filtrai, meniu ---------- */
  // atidarytas darbas, filtras ir užklausos pasirinkimas lieka kita kalba
  $$('[data-kalba]').forEach(a => a.addEventListener('click', () => { a.href = a.href.split(/[?#]/)[0] + location.search + (byId(location.hash.slice(1)) ? location.hash : ''); /* žymė tik ten, kur yra forma: kitaip ji pasiektų vėlesnį „Noriu panašios“ paspaudimą */ if ($('form')) try { sessionStorage.setItem('idento-kalba', '1'); } catch {} }));
  const fil = $('.fil');
  if (fil) {
    const say = fil.nextElementSibling, q = new URLSearchParams(location.search).get('tipas');
    const show = v => { let n = 0; $$('#darbai>li').forEach(l => { l.hidden = v !== 'all' && l.dataset.type !== v; n += !l.hidden; }); say.textContent = `${say.dataset.n}: ${n}`; };
    const r = $(`input[value="${q === 'shop' || q === 'site' ? q : 'all'}"]`, fil); r.checked = true; show(r.value);
    fil.addEventListener('change', e => {
      const v = e.target.value, u = new URL(location.href); show(v);
      if (v === 'all') u.searchParams.delete('tipas'); else u.searchParams.set('tipas', v); history.replaceState(history.state, '', u);
    });
  }
  const menu = $('#meniu'), burger = $('.virs>.men');
  burger.setAttribute('aria-expanded', 'false');
  menu.addEventListener('beforetoggle', e => { const on = e.newState === 'open'; burger.setAttribute('aria-expanded', on); $$('main,footer,.logo,.kalb,.skip').forEach(x => { x.inert = on; }); });
  matchMedia('(min-width: 900px)').addEventListener('change', e => { if (e.matches && menu.matches(':popover-open')) menu.hidePopover(); });

  sync(); // tiesioginė nuoroda į darbą (kai filtras jau nustatytas)

  /* ---------- Užklausos forma: tikrina, bet nesiunčia ir to neslepia ---------- */
  const form = $('form'); if (!form) return;
  $('.btn', form).disabled = false;
  const el = form.elements, liked = $('.kon', form), wipe = $('[data-valyti]', form), KEY = 'idento-juodrastis';
  const rule = { name: v => v.length > 1, mail: v => /^\S+@\S+\.\S{2,}$/.test(v), msg: v => v.length > 4 };
  const like = w => { liked.hidden = !w; $('b', liked).textContent = w?.name || ''; el.like.value = w?.id || ''; };
  const mark = (k, ok) => { el[k].setAttribute('aria-invalid', !ok); $(`#${k}-e`).textContent = ok ? '' : el[k].dataset.e; return ok; };
  const check = k => mark(k, rule[k](el[k].value.trim()));

  // Juodraštis lieka tik šiame naršyklės skirtuke (sessionStorage), niekur nesiunčiamas ir dingsta uždarius skirtuką.
  const draft = {
    read() { try { return JSON.parse(sessionStorage.getItem(KEY)); } catch { return null; } },
    save() {
      const d = { name: el.name.value, mail: el.mail.value, msg: el.msg.value, need: el.need.value, like: el.like.value };
      wipe.hidden = !(d.name || d.mail || d.msg); try { sessionStorage.setItem(KEY, JSON.stringify(d)); } catch {}
    },
    clear() { try { sessionStorage.removeItem(KEY); } catch {} form.reset(); like(null); Object.keys(rule).forEach(k => mark(k, true)); $('.status', form).textContent = ''; wipe.hidden = true; },
  };
  const d = draft.read(), q = new URLSearchParams(location.search), asked = byId(q.get('darbas')), type = asked?.type || q.get('tipas');
  if (d) { for (const k of ['name', 'mail', 'msg']) el[k].value = d[k] || ''; el.need.value = d.need || ''; like(byId(d.like)); }
  // naujas paspaudimas („Noriu panašios“, „Aptarti parduotuvę“) svarbesnis už juodraštį; kalbos keitimas, perkrovimas ir „Atgal“ – ne
  let same = performance.getEntriesByType('navigation')[0]?.type !== 'navigate'; try { same ||= !!sessionStorage.getItem('idento-kalba'); sessionStorage.removeItem('idento-kalba'); } catch {}
  if (!d || !same) { if (asked) like(asked); if (type === 'site' || type === 'shop') el.need.value = type; }
  draft.save();
  form.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') check(e.target.name); draft.save(); });
  $('button', liked).onclick = () => { like(null); draft.save(); el.name.focus(); };
  wipe.onclick = () => { draft.clear(); el.name.focus(); };
  form.addEventListener('issiusta', draft.clear); // kai atsiras tikras siuntimas: po sėkmės form.dispatchEvent(new Event('issiusta'))
  form.addEventListener('submit', e => {
    e.preventDefault(); const s = $('.status', form); s.textContent = '';
    const bad = Object.keys(rule).filter(k => !check(k)); if (bad.length) el[bad[0]].focus(); else s.textContent = s.dataset.ok;
  });
})();

/* ---------- Projekto istorija: demonstracijos įrašas ---------- */
(() => {
  const box = document.querySelector('.fil0'); if (!box) return;
  const video = box.querySelector('video'), cover = box.querySelector('.fp'), note = box.querySelector('.nt'), parts = [...box.querySelectorAll('.fs li')];
  const at = li => +li.querySelector('button').dataset[video.currentSrc.includes('-m-') || (!video.currentSrc && matchMedia('(max-width:759px)').matches) ? 'm' : 'd'];
  const say = k => { const s = k ? note.dataset[k] : ''; if (note.textContent !== s) note.textContent = s; };
  const ready = () => { cover.hidden = false; video.controls = false; }; // kol matomas viršelis, paslėpti valdikliai negauna fokuso
  const fail = () => { ready(); say('er'); box.classList.add('er'); };
  // Įrašas pradedamas siųsti tik paspaudus; iki tol matomas tikras jo kadras.
  const play = time => {
    if (box.classList.contains('er')) { box.classList.remove('er'); video.load(); }
    const had = document.activeElement === cover; cover.hidden = true; video.controls = true; if (had) video.focus({ preventScroll: true }); say('kr');
    if (time !== undefined) { if (video.readyState) video.currentTime = time; else video.addEventListener('loadedmetadata', () => { video.currentTime = time; }, { once: true }); }
    video.play().catch(e => { if (e.name !== 'AbortError') fail(); });
  };
  ready(); cover.onclick = () => play();
  parts.forEach(li => { li.querySelector('button').onclick = () => { play(at(li) + .01); box.querySelector('.fv').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }; });
  video.addEventListener('playing', () => say('')); video.addEventListener('waiting', () => say('kr')); video.addEventListener('pause', () => say(''));
  video.addEventListener('error', fail); video.querySelector('source:last-of-type').addEventListener('error', fail);
  video.addEventListener('timeupdate', () => { const now = parts.findLastIndex(li => at(li) <= video.currentTime + .05); parts.forEach((li, i) => { li.classList.toggle('dab', i === now); li.querySelector('button').toggleAttribute('aria-current', i === now); }); });
  document.querySelector('[data-filmas]')?.addEventListener('click', e => { e.preventDefault(); box.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); play(); video.focus({ preventScroll: true }); });
})();

/* Telefone pasirinkus atsakymą viršuje esantis užsidaro: paliesta eilutė turi likti po pirštu. */
document.querySelectorAll('.vdl .dem, .pln .dem').forEach(d => { let row, y; const mark = e => { row = e.target.closest('label'); y = row?.getBoundingClientRect().top; };
  d.addEventListener('pointerdown', mark); d.addEventListener('keydown', () => { row = null; });
  d.addEventListener('change', () => { if (!row) return; const r = row, y0 = y; requestAnimationFrame(() => { const dy = r.getBoundingClientRect().top - y0; if (Math.abs(dy) > 2) scrollBy({ top: dy, behavior: 'instant' }); }); }); });

/* ---------- „Langas“: pasirinktas darbas keičia vaizdą už lango ir visos salės šviesą ---------- */
(() => {
  const hall = document.querySelector('.sale'), list = hall.querySelector('.kal ul'), items = [...list.children], layers = [...hall.querySelectorAll('.sienos [data-w], .pro > [data-w]')], cards = [...hall.querySelectorAll('.kort [data-w], .pab [data-w]')];
  const phone = matchMedia('(max-width:759px),(max-width:1100px) and (max-aspect-ratio:11/10)'), calm = matchMedia('(prefers-reduced-motion:reduce)'); let want = hall.dataset.w, timer = 0;
  // vaizdai atsiunčiami tik prireikus (arba kai puslapis jau įsikrovęs)
  const load = id => Promise.all(layers.filter(e => e.dataset.w === id).map(e => { const img = e.querySelector('img'); e.querySelectorAll('[data-srcset]').forEach(s => { s.srcset = s.dataset.srcset; s.removeAttribute('data-srcset'); }); if (img.dataset.src) { img.src = img.dataset.src; img.removeAttribute('data-src'); } return img.decode().catch(() => {}); }));
  const show = async id => { if (want === id && hall.dataset.w === id) return; want = id; cards.forEach(e => e.classList.toggle('on', e.dataset.w === id)); await load(id); if (want !== id) return; hall.dataset.w = id; layers.forEach(e => e.classList.toggle('on', e.dataset.w === id)); };
  const current = () => items.find(e => e.classList.contains('akt'))?.dataset.id;
  new MutationObserver(() => { clearTimeout(timer); timer = setTimeout(() => { const id = current(); if (id) show(id); }, 70); }).observe(list, { subtree: true, attributes: true, attributeFilter: ['class'] });
  const middle = () => { if (!phone.matches) return; const c = list.scrollLeft + list.clientWidth / 2, d = items.map(e => Math.abs(e.offsetLeft - list.offsetLeft + e.offsetWidth / 2 - c)), k = d.indexOf(Math.min(...d)); items.forEach((e, i) => e.classList.toggle('akt', i === k)); };
  list.addEventListener('scroll', middle, { passive: true }); if (phone.matches) requestAnimationFrame(() => { const e = items[+hall.querySelector('.kal').dataset.c]; list.scrollLeft = e.offsetLeft - list.offsetLeft + e.offsetWidth / 2 - list.clientWidth / 2; middle(); });
  // telefone palietus šone esantį darbą jis pirma atslenka į vidurį, antras palietimas jį atidaro
  list.addEventListener('click', e => { const li = e.target.closest('li'); if (!phone.matches || !li || Math.abs(li.getBoundingClientRect().left + li.offsetWidth / 2 - innerWidth / 2) < li.offsetWidth * .4) return; e.preventDefault(); e.stopPropagation(); list.scrollTo({ left: li.offsetLeft - list.offsetLeft + li.offsetWidth / 2 - list.clientWidth / 2, behavior: calm.matches ? 'instant' : 'smooth' }); }, true);
  // kitų darbų vaizdai pradedami siųsti lankytojui pirmą kartą palietus ar pajudinus pelę
  const rest = async () => { if (navigator.connection?.saveData) return; for (const e of items) await load(e.dataset.id); };
  for (const n of ['pointermove', 'touchstart', 'focusin']) hall.addEventListener(n, rest, { once: true, passive: true });
  // žvilgsnis pro langą: vaizdas juda priešinga kryptimi nei pelė
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) { const view = hall.querySelector('.pro'); let raf = 0; hall.addEventListener('pointermove', e => { if (calm.matches || raf) return; raf = requestAnimationFrame(() => { raf = 0; view.style.setProperty('--px', `${(.5 - e.clientX / innerWidth) * 3.4}%`); view.style.setProperty('--py', `${(.5 - e.clientY / innerHeight) * 2.6}%`); }); }); }
  // klaviatūra grįžus į pirmą ekraną, jis vėl parodomas visas
  hall.addEventListener('focusin', e => { if (scrollY > 60 && !e.target.closest('.pab') && e.target.matches(':focus-visible')) scrollTo({ top: 0, behavior: 'instant' }); });
  // antraštės spalva pagal tai, kas po ja
  const dark = [hall], tone = () => { document.body.classList.toggle('slenka', scrollY > 8); document.body.classList.toggle('tamsu', dark.some(e => { const r = e.getBoundingClientRect(); return r.top <= 40 && r.bottom > 60; })); }; addEventListener('scroll', tone, { passive: true }); addEventListener('resize', tone); tone();
})();
