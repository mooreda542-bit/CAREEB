import { useEffect, useRef } from 'react';

/**
 * Custom hook to add scroll reveal animations to child elements
 * Automatically checks for IntersectionObserver and prefers-reduced-motion
 */
export function useScrollReveal(options = { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    // Skip animation if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      if (containerRef.current) {
        const elements = containerRef.current.querySelectorAll('.reveal-init');
        elements.forEach((el) => el.classList.add('reveal-active'));
      }
      return;
    }

    if (!('IntersectionObserver' in window)) {
      if (containerRef.current) {
        const elements = containerRef.current.querySelectorAll('.reveal-init');
        elements.forEach((el) => el.classList.add('reveal-active'));
      }
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
          obs.unobserve(entry.target);
        }
      });
    }, options);

    if (containerRef.current) {
      const elements = containerRef.current.querySelectorAll('.reveal-init');
      elements.forEach((el) => observer.observe(el));
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return containerRef;
}
