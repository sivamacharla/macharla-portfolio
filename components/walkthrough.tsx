'use client';

import { Play } from 'lucide-react';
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
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (playing) video.current?.focus();
  }, [playing]);

  if (playing && !failed)
    return (
      <video ref={video} className="shot aspect-[16/10]" controls autoPlay muted playsInline aria-label={`Recording of ${name}. ${description}`} onError={() => setFailed(true)}>
        <source src={`/walkthroughs/${slug}.mp4`} type="video/mp4" onError={() => setFailed(true)} />
        <track kind="captions" srcLang="en" label="English" src={`/walkthroughs/${slug}.vtt`} default />
      </video>
    );
  return (
    <div className="relative">
      {children}
      {failed ? (
        <p role="alert" className="mt-3 text-[0.95rem]">The recording could not be loaded. <a className="link" href={`/walkthroughs/${slug}.mp4`}>Open the file</a> instead.</p>
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="button button-solid absolute bottom-3 left-3 cursor-pointer" aria-label={`Watch, ${seconds} s: walkthrough of ${name}`}>
          <Play className="size-4" fill="currentColor" aria-hidden="true" />
          Watch, {seconds} s
        </button>
      )}
    </div>
  );
}
