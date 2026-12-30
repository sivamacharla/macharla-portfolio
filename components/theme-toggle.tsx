'use client';

import { Contrast } from 'lucide-react';

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const current = root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = current === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage can be blocked. The choice then lasts until the page is reloaded.
    }
  }
  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark theme" className="grid size-11 cursor-pointer place-items-center rounded-sm hover:text-accent">
      <Contrast className="size-5" aria-hidden="true" />
    </button>
  );
}
