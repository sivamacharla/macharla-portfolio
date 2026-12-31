import 'react';

declare module 'react' {
  interface CSSProperties {
    /** Position in a staggered group. Delays are calculated from it in globals.css. */
    '--i'?: number;
  }
}
