/** The monogram: an M whose middle strokes are the V of Vimjam. */
export function Mark({ className, draw = false }: { className?: string; draw?: boolean }) {
  return (
    <svg viewBox="0 2 64 52" fill="none" strokeWidth="9" aria-hidden="true" className={`${className ?? ''} ${draw ? 'mark-draw' : ''}`}>
      <path pathLength={1} d="M7 56V0" stroke="currentColor" />
      <path pathLength={1} d="M57 56V0" stroke="currentColor" />
      <path pathLength={1} d="M9.5 -3 32 42 54.5 -3" stroke="var(--color-accent)" strokeLinejoin="miter" />
    </svg>
  );
}
