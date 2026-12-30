# Valentine's Day site

A single-page React app built with Vite. Hover over **No**
or touch it to make it move. **Yes** opens the celebration, and **Back**
returns to the invitation.

## Run locally

Install [Node.js](https://nodejs.org/) 22.22 or newer with npm. This project
was tested with Node 24. Open a terminal in the folder containing `package.json`.

```sh
npm install
npm run dev
```

Open the local URL Vite prints, usually [http://localhost:5173](http://localhost:5173).
Vite compiles the JSX and updates the page when you save a file. Keep the
terminal open while you work. Press **Ctrl+C** to stop the server.

On later visits, run `npm run dev` again. Run `npm install` again if the
dependencies change. If PowerShell blocks `npm.ps1`, use `npm.cmd install`
and `npm.cmd run dev` in the same folder.

## Find the code

| To change | Open |
| --- | --- |
| The question, first GIF or Yes link | [Invitation.jsx](src/components/Invitation.jsx) |
| The celebration text, signature, second GIF or Back link | [Celebration.jsx](src/components/Celebration.jsx) |
| How No reacts to a touch or hover, or its speed | [NoButton.jsx](src/components/NoButton.jsx) |
| Where No can land | [buttonPosition.js](src/utils/buttonPosition.js) |
| The colors, typography, spacing and button styles | [src/styles.css](src/styles.css) |
| Which screen each URL opens | [src/App.jsx](src/App.jsx) |
| Browser tab titles | The `<title>` in [Invitation.jsx](src/components/Invitation.jsx) and [Celebration.jsx](src/components/Celebration.jsx) |
| Browser tab icon | [Heart SVG](public/heart.svg) and [PNG fallback](public/heart.png) |

## Why there is one HTML file

1. The browser loads [index.html](index.html). It contains a place for React
   to render the app, `<div id="root"></div>`, and loads the startup script.
2. [src/main.jsx](src/main.jsx) calls `createRoot` once, loads the shared
   styles, and starts React Router.
3. [src/App.jsx](src/App.jsx) matches the URL to a component. A component
   is a JavaScript function that returns JSX describing what to display.

At `/`, React shows the invitation. The Yes link changes the URL to `/yes`
and React swaps in the celebration. Back returns to `/`. Both screens
share one document, and the browser's Back and Forward buttons still work.
Old links to `/index.html` and `/yes.html` redirect to the matching routes.

In JSX, `className="btn"` applies
the shared button style. The `.buttons` grid holds Yes and No, reserving
space for both even after No starts moving.

### How No moves

1. `onPointerEnter` handles a mouse entering the button or a finger touching it.
2. `useRef` gives the component access to the buttons and the current animation.
   It measures No before cancelling a previous move, so the next move starts
   from the spot the visitor sees.
3. `randomPosition` finds a destination inside the visible screen that leaves
   Yes clear. The browser animates the move for `MOVE_DURATION_MS` milliseconds.
4. `useEffect` listens for changes to the screen or zoom level. The cleanup
   function removes those listeners when the component is removed.

## Images and font

The GIFs are in [src/assets](src/assets). The invitation prefetches the
celebration GIF to reduce waiting after clicking Yes. If you rename it,
update the imports in `Invitation.jsx` and `Celebration.jsx`.

Both screens use Single Day from Google Fonts. [index.html](index.html)
loads the font, and [src/styles.css](src/styles.css) sets a fallback for slow
or offline connections. The site needs no API keys or environment variables.
Any text you include in a component is visible to visitors.

## Build and preview

```sh
npm run build
npm run preview
```

The build creates `dist/`. Open the preview URL printed in the terminal,
usually [http://localhost:4173](http://localhost:4173). Rebuild after editing
source files to update this preview.

To check a change, try the first hover and several quick taps on No. Rotate
or resize the screen and check that No stays visible and Yes stays in place.
Follow Yes, refresh `/yes`, then use Back.

## Deploy to Vercel

Keep the project root at the folder containing `package.json`.
[vercel.json](vercel.json) sets the build command to `npm run build` and the
output folder to `dist`. Its rewrites serve the same `index.html` for direct
visits to `/yes` and `/yes.html`, so React Router can display the celebration.

Commit the source, assets, configuration and `package-lock.json` together.
The existing Git integration can deploy the production branch after a push.
`node_modules/` and `dist/` are generated locally and ignored by Git.
