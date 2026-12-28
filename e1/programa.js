// E1: ramus judesys. Atidarytas vaizdas išauga iš savo vietos ir į ją grįžta; daugiau nieko nejuda.
(() => {
  let run = null;
  const fly = (src, a, b, host, hide, ms) => {
    run?.finish(); if (!a?.width || !b?.width) return; const c = src.cloneNode(); c.removeAttribute('srcset'); c.src = src.currentSrc || src.src; c.alt = ''; c.className = 'fly'; c.removeAttribute('loading'); c.style.cssText = `left:${b.left}px;top:${b.top}px;width:${b.width}px;height:${b.height}px`; host.append(c); hide.style.visibility = 'hidden';
    run = c.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})` }, { transform: 'none' }], { duration: ms, easing: 'cubic-bezier(.77,0,.175,1)' });
    run.onfinish = run.oncancel = () => { c.remove(); hide.style.visibility = ''; run = null; };
  };
  const vis = pz => pz.querySelector(pz.dataset.v === 'm' ? '.sm' : '.sd');
  const api = perziura({
    atidaryti(_, from, pz) { const im = from?.querySelector('img'); if (!im) return; const phone = !!from.closest('.m'); if (phone !== (pz.dataset.v === 'm')) pz.querySelector(`.rod [data-view="${phone ? 'm' : 'd'}"]`).click(); const t = vis(pz), a = im.getBoundingClientRect(); fly(im, a, t.getBoundingClientRect(), pz, t, 520); pz.querySelector('.inf').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: 300, fill: 'backwards', easing: 'ease-out' }); },
    uzdaryti(s, to) { const im = to?.querySelector('img'); if (!im) return; const a = im.getBoundingClientRect(), portrait = s.width < s.height; if (portrait !== a.width < a.height) return; fly(im, s, a, document.body, im, 380); },
    pirmyn: (d, pz, calm) => calm ? 0 : pz.querySelector('.pg').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: 'ease-out', fill: 'forwards' }).finished,
    atvyko: (d, pz, calm) => { const g = pz.querySelector('.pg'); g.getAnimations().forEach(a => a.cancel()); if (!calm) g.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' }); },
  });
  return api;
})();
