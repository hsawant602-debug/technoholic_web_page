import { useCallback } from 'react';

/**
 * Mouse users get the CSS `scroll-behavior: smooth` experience. Users who ask
 * their browser to reduce motion get an instant jump instead.
 */
export function useSmoothScroll() {
  return useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* "Home" returns to the very top so the college masthead is visible again. */
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      return;
    }

    target.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);
}
