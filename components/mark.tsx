/**
 * The monogram: one continuous line that writes an M, whose last stroke is also the first stroke of the V.
 * The other concepts are in docs/brand/. To switch, change this file and app/icon.svg, then run
 * `node scripts/build-brand.mjs`.
 */
export function Mark({ className, animated = false }: { className?: string; animated?: boolean }) {
  return (
    <svg viewBox="0 0 72 48" fill="none" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`${className ?? ''} ${animated ? 'mark-draw' : ''}`}>
      <path d="M53 43 66 5" pathLength="1" stroke="var(--color-accent)" />
      <path d="M6 43V5L23 31 40 5 53 43" pathLength="1" stroke="currentColor" />
    </svg>
  );
}
