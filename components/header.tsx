'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { navigation, site } from '@/content/site';
import { Mark } from './mark';
import { ThemeToggle } from './theme-toggle';

export function Header() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper">
      <div className="shell flex min-h-16 flex-wrap items-center justify-between">
        <Link href="/" aria-label={`${site.name}, home`} onClick={() => setOpen(false)} className="py-2">
          <Mark className="h-7 w-8" />
        </Link>
        <div className="flex items-center gap-1 lg:order-last lg:ml-6">
          <ThemeToggle />
          <button
            ref={button}
            type="button"
            aria-expanded={open}
            aria-controls="site-navigation"
            onClick={() => setOpen(!open)}
            className="flex min-h-11 cursor-pointer items-center gap-2 px-2 font-medium lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            Menu
          </button>
        </div>
        <nav id="site-navigation" aria-label="Main" className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-paper px-[clamp(1.25rem,4vw,3rem)] pb-4 lg:static lg:ml-auto lg:block lg:overflow-visible lg:border-0 lg:p-0`}>
          <ul className="lg:flex lg:gap-6">
            {navigation.map(({ label, href }) => (
              <li key={href} className="border-t border-line lg:border-0">
                <Link href={href} onClick={() => setOpen(false)} className="block py-3 hover:text-accent lg:py-2 lg:text-[0.95rem]">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
