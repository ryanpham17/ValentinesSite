# Valentine's Day site

## Run locally

1. Download or clone the project. If you downloaded a ZIP, extract it first.
2. Open `index.html` in a modern browser. On Windows you can also run
   `Start-Process .\index.html` in PowerShell from the project folder.
3. Hover over **No** or tap it on a touchscreen to make it move.
   Choose **Yes** to open the celebration page.

No install, build step, or web server is required. Keep the folders together
so the browser can load the scripts, styles, GIFs, and font offline.
The Latin version of Single Day is bundled under the [SIL Open Font License](fonts/OFL.txt).

## Customize

- Edit the question in `index.html` and the celebration message in `yes.html`.
- Change the background and button colors in `style/css/styles.css`.
- Adjust the No button's movement in `no-button.js`. The duration is in milliseconds.
- To change an illustration, place the file in `images/` and update the
  corresponding image's `src` and `alt` in the HTML.
