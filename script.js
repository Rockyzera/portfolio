// =========================================================
// ROGER GABRIEL MUNIZ FERREIRA — PORTFÓLIO
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Ano no rodapé ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Menu mobile ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav__links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Contador estilo "timecode" de câmera ---------- */
  const timecodeEls = [
    document.getElementById('timecode'),
    document.getElementById('timecode2')
  ].filter(Boolean);

  if (timecodeEls.length) {
    const start = Date.now();

    function pad(n) { return String(n).padStart(2, '0'); }

    function tick() {
      const elapsedMs = Date.now() - start;
      const totalSeconds = Math.floor(elapsedMs / 1000);
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      const frames = Math.floor((elapsedMs % 1000) / 1000 * 30); // pseudo-frames a 30fps

      const text = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
      timecodeEls.forEach(el => { el.textContent = text; });
    }

    tick();
    setInterval(tick, 1000 / 24);
  }

  /* ---------- Pausa o carrossel ao passar o mouse / toque ---------- */
  const carousel = document.getElementById('carousel');
  if (carousel) {
    const pause = () => carousel.classList.add('is-paused');
    const resume = () => carousel.classList.remove('is-paused');

    carousel.addEventListener('mouseenter', pause);
    carousel.addEventListener('mouseleave', resume);
    carousel.addEventListener('touchstart', pause, { passive: true });
    carousel.addEventListener('touchend', resume);
  }

  /* ---------- Revelar projetos ao rolar a página ---------- */
  const takes = document.querySelectorAll('.take');

  if ('IntersectionObserver' in window && takes.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('is-visible'), index * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    takes.forEach(take => observer.observe(take));
  } else {
    // fallback: sem IntersectionObserver, apenas mostra tudo
    takes.forEach(take => take.classList.add('is-visible'));
  }

});
