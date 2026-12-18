"use client";

import { useRef, useState } from "react";
import type { Video } from "@/lib/videos";

// Portrait talks: a poster with a play button until pressed, then the browser's own controls.
// Nothing downloads before play, and only one video plays at a time.
export default function VideoReel({ videos }: { videos: Video[] }) {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [started, setStarted] = useState<number[]>([]);

  function start(i: number) {
    setStarted((s) => (s.includes(i) ? s : [...s, i]));
    refs.current[i]?.play().catch(() => {});
  }

  function pauseOthers(i: number) {
    refs.current.forEach((v, j) => {
      if (j !== i && v && !v.paused) v.pause();
    });
  }

  return (
    <ul className="reels">
      {videos.map((v, i) => {
        const n = String(i + 1).padStart(2, "0");
        const name = v.title ?? `Banji Alabi, Esq., talk ${n}`;
        const isStarted = started.includes(i);
        return (
          <li key={v.src} className="reel">
            <div className="reel-frame">
              <video
                ref={(el) => {
                  refs.current[i] = el;
                }}
                poster={v.poster}
                preload="none"
                playsInline
                controls={isStarted}
                onPlay={() => pauseOthers(i)}
                aria-label={name}
              >
                <source src={v.src} type="video/mp4" />
              </video>
              {!isStarted && (
                <button type="button" className="reel-play" onClick={() => start(i)} aria-label={`Play video: ${name}, ${v.duration}`}>
                  <span className="reel-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M7 4.5v15a1 1 0 0 0 1.52.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5Z" />
                    </svg>
                  </span>
                  <span className="reel-time" aria-hidden="true">{v.duration}</span>
                </button>
              )}
            </div>
            <div className="reel-meta">
              <span className="num">{n}</span>
              <h3>{v.title ?? <span className="muted">Banji Alabi, Esq.</span>}</h3>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
