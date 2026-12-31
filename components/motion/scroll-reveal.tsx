'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Plays the entrance of every element with a `data-reveal` attribute, once, when it scrolls into view.
 * The kinds of entrance are in globals.css. Placed once in the layout, so sections stay server components.
 *
 * Elements are visible by default. Only this script hides them, and only those still below the screen,
 * so nothing flashes and everything can be read when JavaScript fails or motion is turned off.
 */
export function ScrollReveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const waiting = [...document.querySelectorAll<HTMLElement>('[data-reveal]')].filter((element) => element.getBoundingClientRect().top > innerHeight);
    const show = (element: Element) => {
      element.removeAttribute('data-armed');
      observer.unobserve(element);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) show(entry.target);
      },
      // Open upwards, so that sections a jump has passed count as seen.
      { rootMargin: '1000000px 0px -12% 0px' },
    );
    for (const element of waiting) {
      element.setAttribute('data-armed', '');
      observer.observe(element);
    }
    const showAll = () => waiting.forEach(show);
    addEventListener('beforeprint', showAll);
    return () => {
      removeEventListener('beforeprint', showAll);
      showAll();
      observer.disconnect();
    };
  }, [pathname]);
  return null;
}
