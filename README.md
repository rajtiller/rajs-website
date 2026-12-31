# Raj's Games

One page with all of Raj's games. Each has a QR code that opens it on a phone. The codes are made in the browser from the
site's own address, so they keep working if the address changes.

- `src/games.ts`: the list of games. Start here to add one.
- `src/components/Cover.tsx`: the drawing on each box.
- `public/games/`: the games that are hosted here. These are built copies; the code lives in its own repo.
- `netlify/`: Monikers' phone joining (`/api/room`), copied from `monikers-v2`.

| Folder | Copied from | How |
| --- | --- | --- |
| `monikers` | `monikers-v2` | `public/` as it is |
| `three-rings` | `three-rings` | `index.html` and the cards PDF |
| `triangle` | `triangle-games` with `docs/triangle-phone-fix.patch` | `vite build --base=./` |
| `borders` | `BORDERS-PUZZLE`, branch `phone` | `vite build --base=./` |
| `square-of-squares` | `square-of-squares-puzzle`, branch `phone` | `vite build --base=./` |
| `chocolate` | `project-factory`, `new-apps/infinite-chocolate` | `vite build --base=./` |
| `math-drill` | `project-factory`, `new-apps/math-drill` | `vite build --base=./` |
| `shortcuts` | `project-factory`, `new-apps/shortcut-trainer` | `vite build --base=./` |

## Run it

`npm install`, then `npm run dev`. Joining Monikers by phone only works on Netlify (or with `netlify dev`).

## Put it online

Netlify reads `netlify.toml`, so there is nothing to fill in: import this repo and deploy.
