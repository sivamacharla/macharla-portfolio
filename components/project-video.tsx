'use client';

import { LoaderCircle, Maximize, Pause, Play } from 'lucide-react';
import Image, { type StaticImageData } from 'next/image';
import { useEffect, useRef, useState } from 'react';

interface Props {
  slug: string;
  name: string;
  seconds: number;
  /** What the recording shows, for people who do not play it. */
  description: string;
  /** A frame of the recording. Stays until the first picture of the video is there. */
  poster: StaticImageData;
  /** What answers in the recording, a real model or a stand-in. */
  model: string;
}

/**
 * A recorded walkthrough that plays, without sound, while most of it is on screen. Nothing is downloaded
 * before that. It waits for the play button when the visitor prefers less motion, saves data, or has paused it.
 */
export function ProjectVideo({ slug, name, seconds, description, poster, model }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [state, setState] = useState<'idle' | 'loading' | 'playing' | 'paused' | 'failed'>('idle');
  const [started, setStarted] = useState(false);
  const file = `/walkthroughs/${slug}.mp4`;

  // A browser may refuse to autoplay, and pausing interrupts a start. Both leave a working play button.
  const play = () => video.current?.play().catch(() => setState((now) => (now === 'failed' ? now : 'paused')));

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (document.fullscreenElement === element) return;
        if (!entry!.isIntersecting) element.pause();
        else if (!stopped.current && !element.ended && !still.matches && !saveData) void play();
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    // The browser's own controls, with a time line, appear in full screen only.
    const onFullscreen = () => {
      element.controls = document.fullscreenElement === element;
    };
    element.addEventListener('fullscreenchange', onFullscreen);
    return () => {
      observer.disconnect();
      element.removeEventListener('fullscreenchange', onFullscreen);
    };
  }, []);

  const active = state === 'playing' || state === 'loading';
  function toggle() {
    stopped.current = active;
    if (active) video.current?.pause();
    else void play();
  }
  function fullscreen() {
    const element = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (element?.requestFullscreen) element.requestFullscreen().catch(() => {});
    else element?.webkitEnterFullscreen?.();
  }

  return (
    <figure>
      <div className="video-frame">
        <Image src={poster} alt="" sizes="(min-width: 1248px) 552px, (min-width: 1024px) 46vw, 100vw" />
        <video
          ref={video}
          muted
          playsInline
          preload="none"
          width={1280}
          height={800}
          aria-label={`Recording of ${name}. ${description}`}
          data-started={started || undefined}
          onPlay={(event) => {
            setState('loading');
            // Tall screens show two recordings. Only one plays at a time.
            for (const other of document.querySelectorAll<HTMLVideoElement>('.video-frame video')) if (other !== event.currentTarget) other.pause();
          }}
          onWaiting={() => setState('loading')}
          onPlaying={() => { setStarted(true); setState('playing'); }}
          onPause={() => setState('paused')}
          onError={() => setState('failed')}
        >
          <source src={file} type="video/mp4" onError={() => setState('failed')} />
          <track kind="captions" srcLang="en" label="English" src={`/walkthroughs/${slug}.vtt`} default />
        </video>
      </div>
      <figcaption className="mt-3 flex items-start justify-between gap-4 text-sm">
        <div className="min-w-0 pt-1">
          <p className="font-medium">Recorded walkthrough, {seconds} s</p>
          <p className="text-muted">
            {state === 'failed' ? <span role="alert">The recording could not be loaded. <a className="link" href={file}>Open the file</a></span> : model}
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={toggle} disabled={state === 'failed'} className="icon-button" aria-label={`${active ? 'Pause' : 'Play'} the recording of ${name}`}>
            {state === 'loading' ? <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" /> : active ? <Pause className="size-4" fill="currentColor" aria-hidden="true" /> : <Play className="size-4" fill="currentColor" aria-hidden="true" />}
          </button>
          <button type="button" onClick={fullscreen} disabled={state === 'failed'} className="icon-button" aria-label={`Show the recording of ${name} in full screen`}>
            <Maximize className="size-4" aria-hidden="true" />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
