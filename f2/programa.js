// F2: lapas pakeliamas nuo stalo ir padedamas atgal; kitas darbas – kitas lapas ant viršaus.
(() => {
  const { perziura, kalade, small, $ } = IDENTO, EO = 'cubic-bezier(.23,1,.32,1)';
  perziura({
    atidaryti(a, f, pz) { const l = $('.lap', pz), r = l.getBoundingClientRect(); if (!a?.width) return; const x = a.left + a.width / 2 - r.left - r.width / 2, y = a.top + a.height / 2 - r.top - r.height / 2; l.animate([{ transform: `translate(${x * .5}px,${y * .5}px) rotate(${x > 0 ? 5 : -5}deg) scale(.72)`, opacity: 0 }, { opacity: 1, offset: .35 }, { transform: 'none', opacity: 1 }], { duration: 460, easing: EO }); },
    pirmyn: (d, pz, calm) => !calm && $('.pora', pz).animate([{ transform: 'none', opacity: 1 }, { transform: `translateX(${-d * 60}px) rotate(${-d * 4}deg)`, opacity: 0 }], { duration: 140, easing: 'ease-out', fill: 'forwards' }).finished,
    atvyko(d, pz, calm) { const s = $('.pora', pz); s.getAnimations().forEach(a => a.cancel()); if (!calm) s.animate([{ transform: `translate(${d * 70}px,30px) rotate(${d * 5}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 340, easing: EO }); },
  });
  kalade(null, { step: () => small.matches ? 90 : 160, dir: 1 });
})();
