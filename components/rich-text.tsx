import type { Rich } from '@/content/projects/types';

/** Renders `code` and [^file] citations. `sources` gives each file its number. */
export function RichText({ text, sources }: { text: Rich; sources: string[] }) {
  return text.split(/(\[\^[^\]]+\]|`[^`]+`)/).map((part, i) => {
    if (part.startsWith('`')) return <code key={i} className="text-[0.88em]">{part.slice(1, -1)}</code>;
    if (!part.startsWith('[^')) return part;
    const file = part.slice(2, -1);
    const number = sources.indexOf(file) + 1;
    return (
      <sup key={i} className="font-sans text-[0.68em] leading-none">
        <a href={`#source-${number}`} aria-label={`Source ${number}: ${file}`} title={file} className="px-[0.25em] py-1 font-semibold text-accent hover:underline">
          {number}
        </a>
      </sup>
    );
  });
}
