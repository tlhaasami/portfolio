import { ArrowUpRight } from "lucide-react";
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
const total = github.total.toLocaleString("en-GB");
const text = (date: Date, options: Intl.DateTimeFormatOptions) => date.toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });

/** One path per shade keeps this to five shapes instead of 366. */
const shades = ["0", "1", "2", "3", "4"].map((level) =>
  days
    .filter((d) => d.level === level)
    .map((d) => `M${d.x + 2} ${d.y}h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z`)
    .join(""),
);

export default function GitHubActivity() {
  const width = days[days.length - 1].x + STEP;
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div>
          <h2 className="title title-3">{total} GitHub contributions in the last year</h2>
          <p className="mt-2">
            Active on {activeDays} days, up to {text(days[days.length - 1].date, { day: "numeric", month: "long", year: "numeric" })}.
          </p>
        </div>
        <a href={`https://github.com/${github.user}`} target="_blank" rel="noopener noreferrer" className="button button-line">
          See my GitHub
          <ArrowUpRight className="size-5" aria-hidden />
        </a>
      </div>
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
          {shades.map((d, level) => (
            <path key={level} d={d} className={`level-${level}`} />
          ))}
        </svg>
      </div>
      <p className="mt-4 flex items-center justify-end gap-1.5 text-sm">
        Less
        {shades.map((_, level) => (
          <svg key={level} width="12" height="12" aria-hidden>
            <rect width="12" height="12" rx="2" className={`level-${level}`} />
          </svg>
        ))}
        More
      </p>
    </div>
  );
}
