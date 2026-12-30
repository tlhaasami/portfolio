// Saves the public GitHub activity graph and repository count to src/data/github.json, so visitors never wait for GitHub.
// Runs on every Netlify or GitHub build. Run "npm run github" to refresh the saved copy by hand.
import { readFileSync, writeFileSync } from "node:fs";

const file = new URL("../src/data/github.json", import.meta.url);
const isBuildServer = process.env.NETLIFY || process.env.GITHUB_ACTIONS;

if (isBuildServer || process.argv.includes("--force")) {
  try {
    const { user } = JSON.parse(readFileSync(file, "utf8"));
    const options = { signal: AbortSignal.timeout(10000) };
    const [html, profile] = await Promise.all([
      fetch(`https://github.com/users/${user}/contributions`, options).then((r) => r.text()),
      fetch(`https://api.github.com/users/${user}`, options).then((r) => r.json()),
    ]);
    const total = Number(html.match(/([\d,]+)\s+contributions\s+in the last year/)?.[1].replaceAll(",", ""));
    const days = [...html.matchAll(/data-date="([\d-]+)"[^>]*data-level="(\d)"/g)]
      .map(([, date, level]) => ({ date, level }))
      .sort((a, b) => a.date.localeCompare(b.date));
    if (!total || !profile.public_repos || days.length < 300) throw new Error("GitHub's page has changed");
    const saved = { user, total, repositories: profile.public_repos, from: days[0].date, to: days.at(-1).date, levels: days.map((d) => d.level).join("") };
    writeFileSync(file, `${JSON.stringify(saved, null, 2)}\n`);
    console.log(`GitHub activity: ${total} contributions`);
  } catch (error) {
    console.warn(`GitHub activity not refreshed, using the saved copy: ${error.message}`);
  }
}
