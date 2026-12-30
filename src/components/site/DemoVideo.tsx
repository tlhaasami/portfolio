"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import Shot from "./Shot";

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
  const [ready, setReady] = useState(false);

  if (playing) {
    return (
      <div className={`shot aspect-video ${ready ? "" : "skeleton"}`}>
        <video
          ref={setStartVolume}
          src={src}
          controls
          autoPlay
          playsInline
          onPlay={pauseOthers}
          onLoadedData={() => setReady(true)}
          onError={() => setReady(true)}
          aria-label={`${name} demo video`}
          className="size-full"
        />
      </div>
    );
  }
  return (
    <button type="button" onClick={() => setPlaying(true)} className="play" aria-label={`Play the ${name} demo`}>
      <Shot src={cover} className="aspect-video" />
      <span className="button button-main" aria-hidden>
        <Play className="size-4 fill-current" />
        Watch the demo
      </span>
    </button>
  );
}
