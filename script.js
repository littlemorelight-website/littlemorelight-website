const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  navigation.classList.toggle('open', !isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('open');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hero = document.querySelector('.hero');
const heroOrbits = document.querySelector('.hero-orbits');

if (!reduceMotion && 'IntersectionObserver' in window) {
  document.body.classList.add('motion-ready');
  const revealItems = document.querySelectorAll('.capability, .offer-card, .advantage li, .step, .market-detail');
  revealItems.forEach((item, index) => {
    item.dataset.reveal = '';
    item.style.setProperty('--reveal-delay', `${(index % 5) * 70}ms`);
  });
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealItems.forEach((item) => revealObserver.observe(item));
}

if (!reduceMotion && hero && heroOrbits && window.matchMedia('(pointer: fine)').matches) {
  let framePending = false;
  hero.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || framePending) return;
    framePending = true;
    window.requestAnimationFrame(() => {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      heroOrbits.style.setProperty('--pointer-x', `${(x * 13).toFixed(1)}px`);
      heroOrbits.style.setProperty('--pointer-y', `${(y * 10).toFixed(1)}px`);
      framePending = false;
    });
  });
  hero.addEventListener('pointerleave', () => {
    heroOrbits.style.setProperty('--pointer-x', '0px');
    heroOrbits.style.setProperty('--pointer-y', '0px');
  });
  window.addEventListener('scroll', () => {
    const bounds = hero.getBoundingClientRect();
    const shift = Math.max(-20, Math.min(20, (bounds.top / Math.max(bounds.height, 1)) * -28));
    heroOrbits.style.setProperty('--scroll-shift', `${shift.toFixed(1)}px`);
  }, { passive: true });
}
