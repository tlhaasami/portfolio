import { writeFile } from "node:fs/promises";
import path from "node:path";

// The comment stops the bundler from scanning the whole project, which made the first save very slow.
const file = path.join(/* turbopackIgnore: true */ process.cwd(), "src/data/theme.json");

/**
 * Saves the accent colour into the project. The ".dev.ts" name means this exists only under "npm run dev":
 * next.config.ts leaves such files out of the published site.
 */
export async function POST(request: Request) {
  const { accent } = await request.json();
  if (typeof accent !== "string" || !/^#[0-9a-f]{6}$/.test(accent)) return Response.json({ error: "Not a colour" }, { status: 400 });

  await writeFile(file, `${JSON.stringify({ accent }, null, 2)}\n`);
  return Response.json({ accent });
}
