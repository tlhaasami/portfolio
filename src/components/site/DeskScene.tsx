"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { BREAK, BUILDS, CYCLE, frame } from "@/lib/deskScene";

const FIRST = 5; // The still picture: part of the way through the first build.
const start = frame(FIRST, 0);

/** What gets built on the floating screen. Each child appears in turn while he types. */
const drawings = [
  [
    <path key="0" d="M14 44h40M150 44h16M172 44h16M194 44h12" className="s-ink" strokeWidth="6" />,
    <rect key="1" x="14" y="60" width="192" height="60" rx="6" className="f-soft" />,
    <path key="2" d="M28 78h74M28 92h50" className="s-ink" strokeWidth="8" />,
    <rect key="3" x="28" y="102" width="36" height="11" rx="4" className="f-accent" />,
    <circle key="4" cx="168" cy="90" r="20" className="f-accent" />,
    <path key="5" d="M20 136h50M88 136h50M156 136h44M20 150h34M88 150h34M156 150h30" className="s-grey" strokeWidth="6" />,
  ],
  [
    <rect key="0" x="10" y="34" width="42" height="126" rx="6" className="f-ink" />,
    <path key="1" d="M20 50h22M20 66h16M20 82h20M20 98h14" stroke="#fff" strokeWidth="5" />,
    <path key="2" d="M66 46h60" className="s-ink" strokeWidth="8" />,
    <path key="3" d="M66 62h42v36H66zM116 62h42v36h-42zM166 62h42v36h-42z" className="f-soft" />,
    <path key="4" d="M76 150v-18M96 150v-30M116 150v-22M136 150v-38" className="s-ink" strokeWidth="11" />,
    <path key="5" d="M156 150v-34M176 150v-42M196 150v-50" className="s-accent" strokeWidth="11" />,
  ],
  [
    <rect key="0" x="92" y="38" width="114" height="24" rx="10" className="f-ink" />,
    <path key="1" d="M104 50h76" stroke="#fff" strokeWidth="5" />,
    <rect key="2" x="14" y="72" width="136" height="48" rx="10" className="f-soft" />,
    <path key="3" d="M28 86h104M28 98h86" className="s-grey" strokeWidth="5" />,
    <path key="4" d="M28 110h48" className="s-accent" strokeWidth="6" />,
    <g key="5">
      <rect x="14" y="134" width="192" height="24" rx="8" fill="none" className="s-ink" strokeWidth="2.5" />
      <path d="M26 146h50" className="s-grey" strokeWidth="5" />
    </g>,
  ],
];

export default function DeskScene() {
  const root = useRef<HTMLDivElement>(null);
  const time = useRef(FIRST);
  const greeting = useRef(false);
  const paused = useRef(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const scene = root.current;
    if (!scene) return;
    const parts = new Map([...scene.querySelectorAll<SVGElement>("[data-part]")].map((el) => [el.dataset.part, el]));
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let hello = 0;
    let last = 0;
    let request = 0;

    const draw = (now: number) => {
      const passed = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!paused.current && !calm.matches) time.current += passed;
      hello += ((greeting.current ? 1 : 0) - hello) * Math.min(1, passed * 9);
      for (const [name, attributes] of Object.entries(frame(time.current, hello))) {
        const el = parts.get(name);
        for (const [key, value] of Object.entries(attributes)) el?.setAttribute(key, String(value));
      }
      request = requestAnimationFrame(draw);
    };

    // Nothing runs while the drawing is off the screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(request);
      if (entry.isIntersecting) request = requestAnimationFrame(draw);
    });
    observer.observe(scene);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(request);
    };
  }, []);

  const part = (name: string) => ({ "data-part": name, ...start[name] });

  function greet() {
    greeting.current = true;
  }

  function stopGreeting() {
    greeting.current = false;
  }

  /** A click sends him for coffee, or back to work if he is already up. */
  function takeBreak() {
    const now = time.current % CYCLE;
    if (now < BREAK) time.current += BREAK - now;
    else if (now > 9.7 && now < 12.8) time.current += 12.8 - now;
  }

  return (
    <div ref={root} className="desk">
      <button
        type="button"
        onPointerEnter={greet}
        onPointerLeave={stopGreeting}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && greet()}
        onBlur={stopGreeting}
        onClick={takeBreak}
        aria-label="Drawing of Talha working at a desk. Press to give him a coffee break."
        className="desk-stage"
      >
        <svg viewBox="40 0 600 530" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden>
          <defs>
            <clipPath id="face-shape">
              <ellipse cx="0" cy="4" rx="34" ry="39" />
            </clipPath>
          </defs>
          <rect x="70" y="150" width="550" height="366" rx="18" className="f-accent" />

          {/* What he is building */}
          <g transform="translate(404 34)">
            <rect width="220" height="172" rx="12" fill="#fff" className="s-ink" strokeWidth="3" />
            {BUILDS.map((name, b) => (
              <g key={name} {...part(`build${b}`)}>
                <text x="14" y="21" className="desk-label">
                  {name}
                </text>
                {drawings[b].map((piece, i) => (
                  <g key={i} {...part(`build${b}-${i}`)}>
                    {piece}
                  </g>
                ))}
              </g>
            ))}
            <path d="M0 29h220" className="s-ink" strokeWidth="3" />
          </g>

          {/* Far arm and leg */}
          <path {...part("farLeg")} stroke="#2b2b2b" strokeWidth="36" />
          <path d="M318 508h36" stroke="#0d0d0d" strokeWidth="17" />
          <circle {...part("farHand")} r="13" fill="#b97f58" />
          <path {...part("farCuff")} stroke="#dcdcdc" strokeWidth="22" />
          <path {...part("farSleeve")} stroke="#2b2b2b" strokeWidth="28" />

          {/* Chair */}
          <g {...part("chair")}>
            <path d="M204 424v56M156 500l48-20 48 20" stroke="#0d0d0d" strokeWidth="9" />
            <circle cx="156" cy="506" r="8" fill="#0d0d0d" />
            <circle cx="252" cy="506" r="8" fill="#0d0d0d" />
            <path d="M146 292c-6 40 0 84 12 124h100" stroke="#fff" strokeWidth="20" />
          </g>

          {/* Near leg and body */}
          <path {...part("nearLeg")} stroke="#3d3d3d" strokeWidth="40" />
          <path d="M296 508h38" stroke="#0d0d0d" strokeWidth="18" />
          <path {...part("neck")} stroke="#b97f58" strokeWidth="26" />
          <path {...part("torso")} stroke="#0d0d0d" strokeWidth="70" />
          <path {...part("shirt")} stroke="#fff" strokeWidth="15" />

          <g {...part("head")}>
            <ellipse {...part("nape")} cy="16" rx="30" ry="29" fill="#17110f" />
            <ellipse cx="-3" cy="-10" rx="40" ry="42" fill="#17110f" />
            <circle {...part("farEar")} cx="34" cy="5" r="8" fill="#b97f58" />
            <g clipPath="url(#face-shape)">
              <ellipse cx="0" cy="4" rx="34" ry="39" fill="#d09a72" />
              <g {...part("face")}>
                <path d="M-60-4h34q2 21 16 20 10-3 20 0 14 1 16-20h40v60H-60z" fill="#17110f" />
                <path d="M-6 25q7 4 13 0" stroke="#d09a72" strokeWidth="3.5" />
                <path d="M2-1q7 9-3 10" stroke="#a96f4a" strokeWidth="3" />
                <path d="M-20-12q7-5 14-1M8-13q7-4 14 1" stroke="#17110f" strokeWidth="4" />
                <g {...part("eyes")}>
                  <circle cx="-12" cy="-3" r="3.6" fill="#17110f" />
                  <circle cx="15" cy="-3" r="3.6" fill="#17110f" />
                </g>
              </g>
              <ellipse {...part("side")} cy="-4" rx="21" ry="30" fill="#17110f" />
            </g>
            <circle {...part("ear")} cy="5" r="8.5" fill="#d09a72" />
            <path d="M-39 0C-46-46-16-58 8-54c26 2 36 24 30 44-6-12-16-19-32-18-20 0-34 8-45 28z" fill="#17110f" />
          </g>

          {/* Desk and laptop */}
          <path d="M326 338h290" stroke="#0d0d0d" strokeWidth="14" />
          <path d="M596 344v164M560 344v164" stroke="#0d0d0d" strokeWidth="9" />
          <path d="M374 327h104" stroke="#d9d9d9" strokeWidth="8" />
          <path d="M479 326l27-84" stroke="#d9d9d9" strokeWidth="8" />
          <path {...part("screen")} d="M474 318l24-73" stroke="#fff" strokeWidth="5" />

          <circle {...part("nearHand")} r="13.5" fill="#d09a72" />
          <path {...part("nearCuff")} stroke="#fff" strokeWidth="23" />
          <path {...part("nearSleeve")} stroke="#0d0d0d" strokeWidth="31" />

          <g {...part("mug")}>
            <path d="M12-4q13 0 10 9-3 5-10 4" stroke="#fff" strokeWidth="5" />
            <path d="M-13-13h26v22q0 5-5 5H-8q-5 0-5-5z" fill="#fff" className="s-ink" strokeWidth="2.5" />
            <path {...part("steam")} d="M-4-22q5-5 0-11M5-22q5-5 0-11" stroke="#fff" strokeWidth="3" />
          </g>

          <g {...part("bubble")}>
            <path d="M-112-66H-8q10 0 10 10v34q0 10-10 10l10 18-26-18h-88q-10 0-10-10v-34q0-10 10-10z" fill="#0d0d0d" />
            <text x="-60" y="-30" textAnchor="middle" className="desk-hello">
              Hi there!
            </text>
          </g>
        </svg>
      </button>
      <button
        type="button"
        onClick={() => {
          paused.current = !paused.current;
          setIsPaused(paused.current);
        }}
        aria-label={isPaused ? "Play the drawing" : "Pause the drawing"}
        className="desk-pause"
      >
        {isPaused ? <Play className="size-4 fill-current" aria-hidden /> : <Pause className="size-4 fill-current" aria-hidden />}
      </button>
    </div>
  );
}
