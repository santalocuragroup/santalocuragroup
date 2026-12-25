const button = document.querySelector('.hamburger');
const nav = document.getElementById('navLinks');

function mostrarMenu(abierto) {
  nav.classList.toggle('open', abierto);
  button.classList.toggle('open', abierto);
  button.setAttribute('aria-expanded', String(abierto));
  button.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  if (abierto) nav.querySelector('a').focus();
  else if (nav.contains(document.activeElement)) button.focus();
}
button.addEventListener('click', () => mostrarMenu(!nav.classList.contains('open')));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) mostrarMenu(false);
});
document.addEventListener('click', e => {
  if (nav.classList.contains('open') && !button.contains(e.target)) mostrarMenu(false);
});
window.addEventListener('pageshow', () => mostrarMenu(false));
document.documentElement.classList.add('js');

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.reveal').forEach(section => observer.observe(section));
}
