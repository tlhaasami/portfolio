"use client";

import { useState } from "react";
import { Play } from "lucide-react";

const START_VOLUME = 0.25;

function setStartVolume(video: HTMLVideoElement | null) {
  if (video) video.volume = START_VOLUME;
}

function pauseOthers(e: React.SyntheticEvent<HTMLVideoElement>) {
  document.querySelectorAll("video").forEach((v) => {
    if (v !== e.currentTarget) v.pause();
  });
}

/** Shows a cover image that loads only when it is near the screen. The video downloads on play. */
export default function DemoVideo({ name, src, cover }: { name: string; src: string; cover: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <video
        ref={setStartVolume}
        src={src}
        controls
        autoPlay
        playsInline
        onPlay={pauseOthers}
        aria-label={`${name} demo video`}
        className="aspect-video w-full rounded-lg bg-black"
      />
    );
  }
  return (
    <button type="button" onClick={() => setPlaying(true)} className="play" aria-label={`Play the ${name} demo`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={cover} alt="" width={1280} height={720} loading="lazy" className="aspect-video w-full object-cover" />
      <span className="button button-main" aria-hidden>
        <Play className="size-5 fill-current" />
        Watch the demo
      </span>
    </button>
  );
}
