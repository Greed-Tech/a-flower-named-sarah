# A Flower Named Sarah

A customised version of the Love Words Flower project. The original 3D typographic flower is retained and loaded only after the countdown reaches 31 December 2026, 11:58 PM India Standard Time.

## Publish with GitHub Pages

1. Create a **new, public GitHub repository** (for example `sarah-new-year`).
2. Extract this project ZIP on your computer.
3. Upload the **contents** of this folder to the root of your new repository. `package.json`, `index.html`, `src/`, `public/` (if present), `vite.config.js`, and `.github/` should be at the repository root. Do not upload the outer folder as an extra nested folder.
4. Commit the files to the `main` branch.
5. In the repository, open **Settings → Pages**.
6. Under **Build and deployment → Source**, choose **GitHub Actions**.
7. Open the **Actions** tab and wait for “Deploy Sarah's flower” to finish successfully.
8. GitHub will show the published website URL under Settings → Pages.

## Important time-lock limitation

This starter uses the visitor's browser clock to trigger the reveal. It is suitable for a surprise experience, but it is **not tamper-proof**: someone technically savvy could change their device clock or inspect the downloaded JavaScript. A truly enforced lock requires a server-side time check and keeping the flower/list content off the public client until the unlock moment. GitHub Pages alone is static hosting and cannot securely enforce that.

The unlock time is configured in `src/App.jsx`:

- `UNLOCK_AT`: 31 December 2026, 23:58, UTC+05:30
- `NEW_YEAR_AT`: 1 January 2027, 00:00, UTC+05:30

To change the date/time, edit those two constants.
