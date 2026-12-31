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
| `src/data/github.json` | The GitHub activity graph. Refreshed on every Netlify build, or by `npm run github` |
| `src/lib/content.ts` | Reads the data and gives it types |
| `src/app/` | The home page, `/services`, a page per case study, the sitemap, robots.txt and llms.txt |
| `src/lib/seo.ts` | Titles, descriptions and structured data for search engines |
| `src/components/site/` | The parts of the page |
| `public/site/` | Pictures and demo videos |

## Keeping it fast

- The first screen is text with a light CSS animation behind it, so it appears at once.
- Pictures and videos show a skeleton until they're ready.
- Demo videos download only when someone presses play.
- Visitors who ask for less motion or less data get still pictures.

## Colours

60% page, 30% dark bands, 10% accent, in a light and a dark theme. Visitors can try another accent with the palette button in the header; it is saved in their browser only. To change the default for everyone, run `npm run dev`, pick a colour there and press **Use for everyone**. It is written to `src/data/theme.json` and `src/app/icon.svg`; commit and push to publish it. That button is not part of the published site.
