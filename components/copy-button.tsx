'use client';

import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [result, setResult] = useState<'copied' | 'failed'>();
  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(undefined), 2500);
    return () => clearTimeout(timer);
  }, [result]);
  // The clipboard is missing on pages without HTTPS and can be blocked, hence the async function.
  const copy = async () => navigator.clipboard.writeText(text);
  return (
    <span className="relative">
      <span role="status" className="status absolute right-0 bottom-full text-sm whitespace-nowrap">{result ? <span className="mb-1.5 block rounded-lg bg-ink px-2.5 py-1 text-paper">{result === 'copied' ? 'Copied' : 'Could not copy'}</span> : null}</span>
      <button type="button" aria-label={label} className="icon-button" onClick={() => copy().then(() => setResult('copied'), () => setResult('failed'))}>
        {result === 'copied' ? <Check className="size-4 text-accent" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
      </button>
    </span>
  );
}
