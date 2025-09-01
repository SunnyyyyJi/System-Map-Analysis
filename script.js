// script.js

document.addEventListener('DOMContentLoaded', () => {
  const accordions = document.querySelectorAll('.accordion');

  accordions.forEach(acc => {
    const single = acc.hasAttribute('data-single');
    const items = acc.querySelectorAll('.accordion-item');

    items.forEach(item => {
      const btn = item.querySelector('.accordion-toggle');
      const panel = item.querySelector('.accordion-content');

      panel.style.height = '0px';

      const close = () => {
        item.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        panel.setAttribute('hidden', '');
        panel.style.height = panel.scrollHeight + 'px';
        requestAnimationFrame(() => (panel.style.height = '0px'));
      };

      const open = () => {
        if (single) {
          acc.querySelectorAll('.accordion-item.open').forEach(o => {
            if (o !== item) {
              const ob = o.querySelector('.accordion-toggle');
              const op = o.querySelector('.accordion-content');
              o.classList.remove('open');
              ob.setAttribute('aria-expanded', 'false');
              op.setAttribute('hidden', '');
              op.style.height = op.scrollHeight + 'px';
              requestAnimationFrame(() => (op.style.height = '0px'));
            }
          });
        }
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        panel.removeAttribute('hidden');
        panel.style.height = '0px';
        requestAnimationFrame(() => (panel.style.height = panel.scrollHeight + 'px'));
      };

      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        expanded ? close() : open();
      });

      btn.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          btn.click();
        }
      });

      panel.addEventListener('transitionend', e => {
        if (e.propertyName === 'height') {
          if (item.classList.contains('open')) panel.style.height = 'auto';
        }
      });
    });
  });
});
