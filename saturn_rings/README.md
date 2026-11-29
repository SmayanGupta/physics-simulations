# Saturn's rings and the Roche limit

A static web page explaining how a moon can be torn into a ring, with the maths of the Roche limit.

## Run it

You need [Node.js](https://nodejs.org) (version 18 or newer).

```bash
npm install     # first time only
npm run dev     # starts the site and opens it in your browser
```

The page reloads by itself every time you save a file. If it ever gets stuck, press `Ctrl + C` in the terminal and run `npm run dev` again.

## Files

| File | What it does |
|---|---|
| `index.html` | All the page's text and sections |
| `src/style.css` | Colours, fonts and layout (sage green palette at the top) |
| `src/main.ts` | Starts everything: maths rendering, stars, scroll effects |
| `src/data.ts` | Saturn's numbers, ring sizes, moon distances and the Roche formula |
| `src/saturn.ts` | Draws the Saturn picture at the top |
| `src/charts.ts` | Draws the to-scale ring chart and the step-by-step icons |

## Other commands

```bash
npm run build     # makes a finished version in the dist/ folder
npm run preview   # opens that finished version
```
