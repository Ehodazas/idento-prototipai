// F1: atverstas darbas nudažo salės šviesą; peržiūra įsižiebia iš darbo vietos.
(() => {
  const { perziura, kalade, small, $ } = IDENTO, EO = 'cubic-bezier(.23,1,.32,1)', hero = $('.hero');
  perziura({
    atidaryti(a, f, pz) { const s = $('.sd', pz), r = s.getBoundingClientRect(); if (a?.width) s.animate([{ transform: `translate(${a.left + a.width / 2 - r.left - r.width / 2}px,${a.top + a.height / 2 - r.top - r.height / 2}px) scale(${Math.max(.2, a.width / r.width)})`, filter: 'brightness(.5)' }, { transform: 'none', filter: 'none' }], { duration: 520, easing: EO }); $('.lap', pz).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' }); },
    pirmyn: (d, pz, calm) => !calm && $('.scena', pz).animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: 'forwards' }).finished,
    atvyko(d, pz, calm) { const s = $('.scena', pz); s.getAnimations().forEach(a => a.cancel()); if (!calm) s.animate([{ opacity: 0, transform: `translateX(${d * 28}px)` }, { opacity: 1, transform: 'none' }], { duration: 300, easing: EO }); },
  });
  if (hero) kalade(w => { hero.style.setProperty('--sv', w.sviesa); }, { step: () => small.matches ? 62 : 190, dir: -1 });
})();
