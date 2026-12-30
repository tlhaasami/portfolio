"use client";

import { useCallback, useState } from "react";

/** A picture with a skeleton in its place until it has loaded. */
export default function Shot({ src, alt = "", className = "", width = 1280, height = 720 }: { src: string; alt?: string; className?: string; width?: number; height?: number }) {
  const [loaded, setLoaded] = useState(false);
  // The picture can finish before React starts, and then onLoad never fires.
  const check = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete) setLoaded(true);
  }, []);

  return (
    <span className={`shot ${loaded ? "" : "skeleton"} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={check} src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" onLoad={() => setLoaded(true)} onError={() => setLoaded(true)} />
    </span>
  );
}
