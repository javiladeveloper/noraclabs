"use client";

import { useEffect, useRef } from "react";

/** Video mudo que corre solo mientras se ve; con movimiento reducido queda la portada. */
export function VideoDiseno({ slug, className = "" }: { slug: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      src={`/disenos/video/${slug}.mp4`}
      poster={`/disenos/video/${slug}.jpg`}
      muted
      loop
      playsInline
      preload="none"
      width={1120}
      height={700}
      aria-hidden
    />
  );
}
