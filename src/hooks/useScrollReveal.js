import { useEffect } from 'react';

export function useScrollReveal() {
  useEffect(() => {
    // Flag HTML as JS-enabled for progressive scroll animations
    document.documentElement.classList.add('js-enabled');

    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      document.querySelectorAll('.reveal-init, .fade-up').forEach(el => {
        el.classList.add('reveal-active', 'in');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active', 'in');
            // Unobserve once revealed
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -20px 0px',
      }
    );

    // Observe both .reveal-init and .fade-up elements
    const elements = document.querySelectorAll('.reveal-init, .fade-up');
    elements.forEach((el) => observer.observe(el));

    // Fallback timer: if any element is still not revealed after 1.5s, force reveal
    const fallbackTimer = setTimeout(() => {
      elements.forEach((el) => el.classList.add('reveal-active', 'in'));
    }, 1500);

    return () => {
      clearTimeout(fallbackTimer);
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);
}
