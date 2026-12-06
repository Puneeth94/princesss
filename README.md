# Someone Left You Flowers — static website

A responsive, original recreation of the supplied reference layout. The bouquet is drawn as an inline SVG and animates on first load; click/tap the bouquet to replay the growing and blooming sequence.

## Run locally
Open `index.html` in a browser. No build step or package installation is required.

## Deploy on Render
1. Create a new **Static Site** in Render.
2. Connect the Git repository containing these files (or upload/push this folder to a Git provider first).
3. Set **Build Command** to blank / none.
4. Set **Publish Directory** to `.`.
5. Deploy.

This project also includes `render.yaml` for Render Blueprint-style configuration.

## Customize
- Edit the letter in `index.html`.
- Adjust colors, typography and responsive layout in `style.css`.
- Flower drawing and animation classes are in `index.html` and `style.css`; click replay logic is in `script.js`.

The site uses Google Fonts when online and falls back to cursive system fonts if unavailable. All flower artwork and code in this project are original and do not depend on the captured third-party production bundles.
