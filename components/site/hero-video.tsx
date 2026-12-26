"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Muted background loop behind the hero. It is only requested after the page has loaded,
 * and not at all for visitors who ask for less motion or less data.
 */
export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // A short pause lets the page settle first, so the video does not slow the first taps.
    let timer: ReturnType<typeof setTimeout>;
    const start = () => {
      timer = setTimeout(() => setEnabled(true), 3000);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, []);

  if (!enabled) return null;

  const toggle = () => {
    const element = video.current;
    if (!element) return;
    if (element.paused) void element.play();
    else element.pause();
  };

  return (
    <>
      <div aria-hidden="true" className="absolute inset-0">
        <video
          ref={video}
          className={`size-full object-cover transition-opacity duration-1000 ${visible ? "opacity-100" : "opacity-0"}`}
          src="/videos/hero-serum.mp4"
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          onPlaying={() => {
            setVisible(true);
            setPaused(false);
          }}
          onPause={() => setPaused(true)}
        />
        {/* keeps the white text readable over the brightest frames */}
        <div className="absolute inset-0 bg-deep/75" />
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Play background video" : "Pause background video"}
        className="icon-btn absolute bottom-16 right-3 z-20 border border-white/40 bg-deep/60 text-white"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {paused ? <path d="M7 4.5v15l12-7.5z" /> : <path d="M6 5h4v14H6zM14 5h4v14h-4z" />}
        </svg>
      </button>
    </>
  );
}
