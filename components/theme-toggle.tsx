'use client';

import { Moon, Sun } from 'lucide-react';

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const current = root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = current === 'dark' ? 'light' : 'dark';
    const apply = () => {
      root.dataset.theme = next;
    };
    // The whole page fades from one theme to the other at once, instead of each part in its own time.
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(apply);
    else apply();
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage can be blocked. The choice then lasts until the page is reloaded.
    }
  }
  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark theme" className="theme-toggle">
      <Sun className="size-5" aria-hidden="true" />
      <Moon className="size-5" aria-hidden="true" />
    </button>
  );
}
