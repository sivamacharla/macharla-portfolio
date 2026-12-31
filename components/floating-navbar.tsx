'use client';

import { FileText } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type FocusEvent } from 'react';
import { navigation, site } from '@/content/site';
import { useScrollSpy } from '@/lib/use-scroll-spy';
import { Mark } from './mark';
import { ThemeToggle } from './theme-toggle';

/** Two thresholds, so the bar cannot flicker when someone stops right at the edge. */
const FLOAT_BELOW = 100;
const REST_ABOVE = 50;

const ids = navigation.map(({ id }) => id);

/** A full-width bar at the top of the page that becomes a floating capsule while scrolling. The motion is in globals.css. */
export function FloatingNavbar() {
  const pathname = usePathname();
  const section = useScrollSpy(ids, pathname);
  const active = pathname === '/' ? section : pathname.startsWith('/projects/') ? 'projects' : '';
  const [floating, setFloating] = useState(false);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const pill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onScroll = () => setFloating((was) => scrollY > (was ? REST_ABOVE : FLOAT_BELOW));
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  // Slides the highlight behind the active link.
  useEffect(() => {
    const place = () => {
      const link = list.current?.querySelector<HTMLElement>('[aria-current]');
      if (!pill.current) return;
      pill.current.style.opacity = link ? '1' : '0';
      if (!link) return;
      pill.current.style.width = `${link.offsetWidth}px`;
      pill.current.style.translate = `${link.offsetLeft}px`;
    };
    place();
    const observer = new ResizeObserver(place);
    if (list.current) observer.observe(list.current);
    return () => observer.disconnect();
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  const close = () => setOpen(false);
  const onBlur = (event: FocusEvent) => {
    if (event.relatedTarget && !header.current?.contains(event.relatedTarget)) close();
  };
  const current = (id: string) => (active === id ? (pathname === '/' ? 'location' : 'true') : undefined);

  return (
    <header ref={header} onBlur={onBlur} className="site-header" data-floating={floating || undefined}>
      <div className="nav-bar">
        <Link href="/" aria-label={`${site.name}, home`} onClick={close} className="grid min-h-11 place-items-center rounded-full px-1.5">
          <Mark animated className="h-6 w-9" />
        </Link>
        <nav aria-label="Main" className="relative hidden lg:block">
          <span ref={pill} aria-hidden="true" className="nav-pill" />
          <ul ref={list} className="relative flex">
            {navigation.map(({ label, id }) => (
              <li key={id}>
                <Link href={`/#${id}`} aria-current={current(id)} className="nav-link">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Link href="/resume" aria-current={pathname === '/resume' ? 'page' : undefined} className="button button-small max-lg:hidden">Resume</Link>
          <button ref={button} type="button" aria-label="Menu" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)} className="menu-button lg:hidden">
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>
      <nav id="site-menu" aria-label="Main" data-open={open || undefined} className="nav-panel lg:hidden">
        <ul>
          {navigation.map(({ label, id }, i) => (
            <li key={id} style={{ '--i': i }}>
              <Link href={`/#${id}`} onClick={close} aria-current={current(id)} className="flex min-h-12 items-center rounded-xl px-4 text-lg aria-[current]:text-accent hover:bg-tint">{label}</Link>
            </li>
          ))}
          <li style={{ '--i': navigation.length }} className="p-2 pt-3">
            <Link href="/resume" onClick={close} className="button button-solid w-full justify-center"><FileText className="size-4" aria-hidden="true" />Resume</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
