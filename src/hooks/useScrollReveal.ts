import { useEffect } from 'react';

/**
 * Adds `visible` to every `.reveal`/`.skill-tags` element when it scrolls
 * into view. Each reveal inside a section is given a staggered
 * `transition-delay` to mirror the original site's choreography.
 *
 * Runs once after mount — the observer disconnects itself once every
 * tracked element has been revealed.
 */
export function useScrollReveal() {
  useEffect(() => {
    const reveals = Array.from(
      document.querySelectorAll<HTMLElement>('section .reveal, footer .reveal'),
    );
    const tagRows = Array.from(
      document.querySelectorAll<HTMLElement>('.skill-tags'),
    );

    // Stagger siblings within each section independently.
    document.querySelectorAll<HTMLElement>('section, footer').forEach((parent) => {
      parent
        .querySelectorAll<HTMLElement>('.reveal')
        .forEach((el, i) => {
          el.style.transitionDelay = `${i * 85}ms`;
        });
    });

    const revealIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('visible');
          revealIo.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
    );
    reveals.forEach((el) => revealIo.observe(el));

    const tagIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('visible');
          tagIo.unobserve(entry.target);
        }
      },
      { threshold: 0.15 },
    );
    tagRows.forEach((row) => tagIo.observe(row));

    return () => {
      revealIo.disconnect();
      tagIo.disconnect();
    };
  }, []);
}
