# Talha Sami, portfolio

The site at [tlhaasami.netlify.app](https://tlhaasami.netlify.app): Next.js 16, React 19 and Tailwind 4, exported as static files.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # writes the site to out/
```

## Where things are

| Path | What it holds |
| --- | --- |
| `src/data/portfolioData.json` | All text, projects, jobs and links. **Edit only this copy.** |
| `public/data/` | Copies of that file, refreshed by `npm run sync` before every dev start and build |
| `src/lib/content.ts` | Reads the data and gives it types |
| `src/app/` | The page, its metadata and the 404 page |
| `src/components/site/` | The parts of the page |
| `public/site/` | Pictures, demo videos, and `hero/` for the first screen |

## Keeping it fast

- The first screen loads one picture. The others load after the page has, one step ahead.
- Demo videos download only when someone presses play.
- The 3D game and Three.js download only when someone presses Play.
- Visitors who ask for less motion or less data get still pictures.
