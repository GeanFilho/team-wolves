// Fileiras de alunos: duplica os stories pra animação dar a volta sem buraco.
document.querySelectorAll('.track').forEach(t => {
  const clones = [...t.children].map(n => n.cloneNode(true));
  clones.forEach(c => c.setAttribute('aria-hidden', 'true'));
  t.append(...clones);
});

// Lanterna: no desktop segue o cursor; sem cursor (celular) a animação "prowl" do CSS ronda sozinha.
document.querySelectorAll('.c, .card').forEach(el => el.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  const r = el.getBoundingClientRect();
  el.style.animation = 'none';
  el.style.setProperty('--x', e.clientX - r.left + 'px');
  el.style.setProperty('--y', e.clientY - r.top + 'px');
}));

// Celular em modo economia bloqueia autoplay e deixa o vídeo parado: força o play e tenta de novo no primeiro toque/rolagem.
const vids = document.querySelectorAll('video');
const playAll = () => vids.forEach(v => { v.muted = true; v.play().catch(() => {}); });
playAll();
['touchstart', 'scroll', 'pointerdown'].forEach(ev => addEventListener(ev, playAll, { once: true, passive: true }));
