"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import type { Target } from "./Shootout";

const Shootout = dynamic(() => import("./Shootout"), { ssr: false });

const bringIntoView = (el: HTMLDivElement | null) => el?.scrollIntoView();

/** The 3D game. None of its code or pictures download until someone asks to play. */
export default function PenaltyGame({ targets, cover }: { targets: Target[]; cover: string }) {
  const [open, setOpen] = useState(false);

  if (open) {
    return (
      <div ref={bringIntoView} className="min-h-[calc(100svh-4rem)]">
        <Shootout targets={targets}>
          <h2 className="display text-6xl md:text-7xl">Pick a target</h2>
          <p className="mt-4 text-lg leading-snug">Each one is a project. Score and you can open it.</p>
        </Shootout>
      </div>
    );
  }
  return (
    <div className="game">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={cover} alt="" width={1440} height={760} loading="lazy" />
      <div className="wrap relative py-20 md:py-28">
        <h2 className="display max-w-[7em] text-6xl md:text-8xl">Fancy a penalty?</h2>
        <p className="mt-4 max-w-sm text-lg leading-relaxed">A small 3D game I built with Three.js. The targets are my projects.</p>
        <button type="button" className="button button-red mt-6" onClick={() => setOpen(true)}>
          Play
        </button>
      </div>
    </div>
  );
}
