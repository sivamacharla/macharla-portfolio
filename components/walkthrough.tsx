'use client';

import { LoaderCircle, Play } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

interface Props {
  slug: string;
  name: string;
  seconds: number;
  description: string;
  /** The screenshot shown until the recording starts. */
  children: ReactNode;
}

/** A screenshot that turns into a recording of the same application. Nothing is downloaded before that. */
export function Walkthrough({ slug, name, seconds, description, children }: Props) {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (playing) video.current?.focus();
  }, [playing]);

  if (playing && !failed)
    return (
      <div className="relative">
      <video ref={video} onCanPlay={() => setReady(true)} className="shot aspect-[16/10] bg-tint" controls autoPlay muted playsInline aria-label={`Recording of ${name}. ${description}`} onError={() => setFailed(true)}>
        <source src={`/walkthroughs/${slug}.mp4`} type="video/mp4" onError={() => setFailed(true)} />
        <track kind="captions" srcLang="en" label="English" src={`/walkthroughs/${slug}.vtt`} default />
      </video>
      <p role="status" className="pointer-events-none absolute inset-0 grid place-items-center">
        {ready ? null : <span className="flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-ink"><LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" />Loading the recording</span>}
      </p>
      </div>
    );
  return (
    <div className="relative">
      {children}
      {failed ? (
        <p role="alert" className="mt-3 text-[0.95rem]">The recording could not be loaded. <a className="link" href={`/walkthroughs/${slug}.mp4`}>Open the file</a> instead.</p>
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="button button-solid cursor-pointer max-sm:mt-3 sm:absolute sm:bottom-3 sm:left-3 sm:z-2" aria-label={`Watch demo, ${seconds} s: recording of ${name}`}>
          <Play className="size-4" fill="currentColor" aria-hidden="true" />
          Watch demo, {seconds} s
        </button>
      )}
    </div>
  );
}
