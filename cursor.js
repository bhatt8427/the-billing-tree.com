/* Improved accessible custom green dot cursor */
(function () {
  if (!window.matchMedia || !window.matchMedia('(pointer: fine) and (hover: hover)').matches) {
    return;
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  function init() {
    if (document.getElementById('custom-cursor')) return;

    const cursor = document.createElement('div');
    cursor.id = 'custom-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cursor);

    const interactiveSelector = 'a, button, [role="button"], .service-card, .ai-tech-card, .feature-pill, .services-filter-btn';
    const textInputSelector = 'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]), textarea, select, [contenteditable="true"]';

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let hasMoved = false;
    let rafId = null;

    function render() {
      currentX += (mouseX - currentX) * 0.35;
      currentY += (mouseY - currentY) * 0.35;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

      if (Math.abs(mouseX - currentX) > 0.1 || Math.abs(mouseY - currentY) > 0.1) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    }

    function show() {
      document.body.classList.add('has-custom-cursor');
      cursor.classList.add('cursor-visible');
    }

    function hide() {
      document.body.classList.remove('has-custom-cursor', 'cursor-on-input');
      cursor.classList.remove('cursor-visible', 'cursor-hover', 'cursor-pressed');
    }

    document.addEventListener('pointermove', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;

      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!hasMoved) {
        hasMoved = true;
        currentX = mouseX;
        currentY = mouseY;
      }

      show();

      if (!rafId) {
        rafId = requestAnimationFrame(render);
      }
    }, { passive: true });

    document.addEventListener('pointerover', (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      if (target.closest(textInputSelector)) {
        document.body.classList.add('cursor-on-input');
        cursor.classList.remove('cursor-hover');
        return;
      }

      document.body.classList.remove('cursor-on-input');
      cursor.classList.toggle('cursor-hover', Boolean(target.closest(interactiveSelector)));
    }, { passive: true });

    document.addEventListener('pointerdown', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      cursor.classList.add('cursor-pressed');
    }, { passive: true });

    document.addEventListener('pointerup', () => {
      cursor.classList.remove('cursor-pressed');
    }, { passive: true });

    document.addEventListener('mouseleave', hide);
    window.addEventListener('blur', hide);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
