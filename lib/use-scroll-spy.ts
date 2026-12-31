'use client';

import { useEffect, useState } from 'react';

/** The id of the section being read: the last one whose top has passed the upper third of the screen. */
export function useScrollSpy(ids: readonly string[], page: string) {
  const [active, setActive] = useState('');
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const sections = ids.map((id) => document.getElementById(id)).filter((element) => element !== null);
      let current = sections.findLast((element) => element.getBoundingClientRect().top <= innerHeight / 3);
      // The last section can be too short to ever reach that line.
      if (current && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) current = sections.at(-1);
      setActive(current?.id ?? '');
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(read);
    };
    schedule();
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
    };
  }, [ids, page]);
  return active;
}
