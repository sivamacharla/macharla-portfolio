'use client';

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="shell py-20 md:py-28">
      <h1 className="display text-[clamp(2.3rem,6vw,4.75rem)]">This page did not load</h1>
      <p className="prose-text mt-6">Something went wrong while showing it. Trying again often fixes this.</p>
      <button type="button" onClick={reset} className="button button-solid mt-8 cursor-pointer">Try again</button>
    </div>
  );
}
