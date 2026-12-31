import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

// The comment stops the bundler from scanning the whole project, which made the first save very slow.
const inProject = (file: string) => path.join(/* turbopackIgnore: true */ process.cwd(), file);

/**
 * Saves the accent colour into the project, and paints the browser tab icon to match. The ".dev.ts" name means this exists only under "npm run dev":
 * next.config.ts leaves such files out of the published site.
 */
export async function POST(request: Request) {
  const { accent } = await request.json();
  if (typeof accent !== "string" || !/^#[0-9a-f]{6}$/.test(accent)) return Response.json({ error: "Not a colour" }, { status: 400 });

  const icon = inProject("src/app/icon.svg");
  const picture = await readFile(icon, "utf8");
  await writeFile(icon, picture.replace(/(<circle[^>]*fill=")#[0-9a-f]{6}/i, `$1${accent}`));
  await writeFile(inProject("src/data/theme.json"), `${JSON.stringify({ accent }, null, 2)}\n`);
  return Response.json({ accent });
}
