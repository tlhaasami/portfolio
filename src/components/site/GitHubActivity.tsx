import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import Reveal from "./Reveal";
import github from "@/data/github.json";

const STEP = 14;
const LEFT = 34;
const TOP = 22;
const first = new Date(`${github.from}T00:00:00Z`);
const days = [...github.levels].map((level, i) => {
  const date = new Date(first);
  date.setUTCDate(first.getUTCDate() + i);
  const place = i + first.getUTCDay();
  return { level, date, x: LEFT + Math.floor(place / 7) * STEP, y: TOP + (place % 7) * STEP };
});
const months = days.filter((d) => d.date.getUTCDate() === 1 && d.x < days[days.length - 1].x - STEP * 2);
const activeDays = days.filter((d) => d.level !== "0").length;
const longestStreak = Math.max(...github.levels.split("0").map((run) => run.length));
const total = github.total.toLocaleString("en-GB");
const text = (date: Date, options: Intl.DateTimeFormatOptions) => date.toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });

const LEVELS = ["0", "1", "2", "3", "4"];
const squares = (list: typeof days) => list.map((d) => `M${d.x + 2} ${d.y}h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z`).join("");

/** The empty calendar is one shape. The coloured days go on top week by week, so they can light up in order. */
const calendar = squares(days);
const lastWeek = (days[days.length - 1].x - LEFT) / STEP;
const weeks = Array.from({ length: lastWeek + 1 }, (_, week) => {
  const inWeek = days.filter((d) => d.x === LEFT + week * STEP);
  return LEVELS.slice(1)
    .map((level) => ({ level, d: squares(inWeek.filter((day) => day.level === level)) }))
    .filter((shape) => shape.d);
});

const stats = [
  { value: github.total, label: "contributions in the last year" },
  { value: github.repositories, label: "public repositories" },
  { value: activeDays, label: "active days" },
  { value: longestStreak, label: "days in a row, at best" },
];

export default function GitHubActivity() {
  const width = days[days.length - 1].x + STEP;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 md:grid-cols-12 md:gap-12">
      <Reveal className="md:col-span-4">
        <h2 className="title title-2">GitHub</h2>
        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5">
          {stats.map((s) => (
            <div key={s.label} className="stat flex flex-col-reverse justify-end">
              <dt className="mt-1 leading-snug">{s.label}</dt>
              <dd className="title title-3 tabular-nums" data-count={s.value}>
                {s.value.toLocaleString("en-GB")}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
      <Reveal className="md:col-span-8">
        <div className="activity" tabIndex={0} role="region" aria-label="GitHub activity graph">
          <svg viewBox={`0 0 ${width} ${TOP + 7 * STEP}`} role="img" aria-label={`${total} contributions on ${activeDays} days in the last year`}>
            {months.map((d) => (
              <text key={d.x} x={d.x} y="11">
                {text(d.date, { month: "short" })}
              </text>
            ))}
            {["Mon", "Wed", "Fri"].map((day, i) => (
              <text key={day} x="0" y={TOP + (i * 2 + 1) * STEP + 10}>
                {day}
              </text>
            ))}
            <path d={calendar} className="level-0" />
            {weeks.map((shapes, week) => (
              <g key={week} className="week" style={{ "--from-start": week, "--from-end": lastWeek - week } as CSSProperties}>
                {shapes.map(({ level, d }) => (
                  <path key={level} d={d} className={`level-${level}`} />
                ))}
                <path d={shapes.map(({ d }) => d).join("")} className="level-4 spark" opacity="0" />
              </g>
            ))}
          </svg>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <a href={`https://github.com/${github.user}`} target="_blank" rel="noopener noreferrer" className="button button-line">
            See my GitHub
            <ArrowUpRight className="size-5" aria-hidden />
          </a>
          <p className="flex items-center gap-1.5 text-sm">
            Less
            {LEVELS.map((level) => (
              <svg key={level} width="12" height="12" aria-hidden>
                <rect width="12" height="12" rx="2" className={`level-${level}`} />
              </svg>
            ))}
            More
          </p>
        </div>
      </Reveal>
    </div>
  );
}
