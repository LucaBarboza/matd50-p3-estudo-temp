(function () {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const counter = document.getElementById('navCounter');
  const fill = document.getElementById('progressFill');
  const btnOverview = document.getElementById('btnOverview');
  let idx = 0;

  function render() {
    slides.forEach((s, i) => s.classList.toggle('active', i === idx));
    if (counter) counter.textContent = `${idx + 1} / ${slides.length}`;
    if (fill) fill.style.width = `${((idx + 1) / slides.length) * 100}%`;
  }

  function go(n) {
    idx = Math.max(0, Math.min(slides.length - 1, n));
    if (document.body.classList.contains('overview-mode')) {
      slides[idx].scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    render();
  }

  document.getElementById('btnPrev')?.addEventListener('click', () => go(idx - 1));
  document.getElementById('btnNext')?.addEventListener('click', () => go(idx + 1));

  btnOverview?.addEventListener('click', () => {
    const on = document.body.classList.toggle('overview-mode');
    btnOverview.textContent = on ? 'Tela Cheia 16:9' : 'Ver Todos';
    if (!on) render();
  });

  document.addEventListener('keydown', (e) => {
    if (document.body.classList.contains('overview-mode')) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      go(idx + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      go(idx - 1);
    } else if (e.key === 'Home') {
      go(0);
    } else if (e.key === 'End') {
      go(slides.length - 1);
    }
  });

  // Render KaTeX once loaded
  window.initSlideMath = function () {
    if (typeof renderMathInElement === 'function') {
      renderMathInElement(document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  };

  render();
})();
