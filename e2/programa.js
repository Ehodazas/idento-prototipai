// E2: spyruokliškas judesys. Vėduoklę galima sukti, kortą – ištraukti, darbus peržiūroje – mesti.
(() => {
  const $ = (s, e = document) => e.querySelector(s), SP = 'linear(0,.36 12%,.77 26%,1.02 41%,1.06 52%,1.02 70%,1)';
  const kal = pz => $('.kal', pz), mid = r => [r.left + r.width / 2, r.top + r.height / 2];
  const from = (a, b) => { const [x, y] = mid(a), [X, Y] = mid(b); return `translate(${x - X}px,${y - Y}px) scale(${Math.max(.18, Math.min(1, a.width / b.width))}) rotate(${x < X ? -14 : 14}deg)`; };
  const api = perziura({
    atidaryti(a, f, pz) { const k = kal(pz); if (!a) return; k.animate([{ transform: from(a, k.getBoundingClientRect()) }, { transform: 'none' }], { duration: 560, easing: SP }); $('.inf', pz).animate([{ transform: innerWidth > 759 ? 'translateX(60%)' : 'translateY(60px)' }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.23,1,.32,1)' }); },
    pirmyn(d, pz, calm) { if (calm) return; return kal(pz).animate([{ transform: 'none' }, { transform: `translateX(${-d * 115}vw) rotate(${-d * 22}deg)` }], { duration: 260, easing: 'cubic-bezier(.5,0,.75,.4)', fill: 'forwards' }).finished; },
    atvyko(d, pz, calm) { const k = kal(pz); k.getAnimations().forEach(a => a.cancel()); if (!calm) k.animate([{ transform: `translateY(26px) scale(.88) rotate(${d * 5}deg)` }, { transform: 'none' }], { duration: 460, easing: SP }); },
  });
  // vėduoklė: sukama pele arba pirštu, paspausta korta atsidaro
  const v = $('.ved'), ul = $('ul', v), li = [...ul.children], n = li.length; let c = api.small.matches ? 1 : (n - 1) / 2, x0 = 0, c0 = 0, on = false, moved = false, vx = 0, lx = 0;
  const set = x => { c = x; ul.style.setProperty('--c', x); li.forEach((l, i) => l.classList.toggle('vid', !matchMedia('(hover:hover)').matches && Math.abs(i - x) < .5)); }, step = () => li[0].offsetWidth * .92;
  set(c);
  v.addEventListener('pointerdown', e => { if (e.button) return; on = true; moved = false; x0 = lx = e.clientX; c0 = c; vx = 0; });
  addEventListener('pointermove', e => { if (!on) return; const dx = e.clientX - x0; if (!moved && Math.abs(dx) < 7) return; moved = true; v.classList.add('tr'); vx = .7 * vx + .3 * (e.clientX - lx); lx = e.clientX; set(Math.max(-.6, Math.min(n - .4, c0 - dx / step()))); });
  const end = () => { if (!on) return; on = false; v.classList.remove('tr'); if (moved) set(Math.max(0, Math.min(n - 1, Math.round(c - vx * 6 / step())))); };
  addEventListener('pointerup', end); addEventListener('pointercancel', end); v.addEventListener('dragstart', e => e.preventDefault());
  v.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  ul.addEventListener('focusin', e => { const i = li.indexOf(e.target.closest('li')); if (e.target.matches(':focus-visible') && (api.small.matches || Math.abs(i - c) > 2.6)) set(i); });
  // poraštės raidės: galima perkelti
  document.querySelectorAll('.dz>span').forEach(s => { let a = null, X = 0, Y = 0; s.addEventListener('pointerdown', e => { a = [e.clientX - X, e.clientY - Y]; s.setPointerCapture(e.pointerId); s.style.zIndex = 5; }); s.addEventListener('pointermove', e => { if (!a) return; X = e.clientX - a[0]; Y = e.clientY - a[1]; s.style.setProperty('--x', X + 'px'); s.style.setProperty('--y', Y + 'px'); }); const z = () => { a = null; s.style.zIndex = ''; }; s.addEventListener('pointerup', z); s.addEventListener('pointercancel', z); });
})();
