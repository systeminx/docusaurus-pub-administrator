# PhishAway — Knowledge Base

This site is built with [Docusaurus 3](https://docusaurus.io/) in docs-only mode.

---

## Prerequisites

Install [Node.js 18+](https://nodejs.org/) before you begin. All commands below are run in a terminal opened inside this project folder (`docusaurus/phishaway-administrator`).

Install dependencies once after cloning:

```
npm install
```

---

## Day-to-day: previewing the site

```
npm start
```

Opens `http://localhost:3000` in your browser. The site hot-reloads whenever you save a file — no restart needed.

---

## Editing articles

Articles live in the `docs/` folder as `.md` files. Open any file in a text editor and edit the content below the frontmatter block:

```
---
title: My Article Title
---

Content starts here.
```

Save the file. The browser refreshes automatically while `npm start` is running.

### Adding a new article

1. Create a `.md` file in the correct subfolder inside `docs/`.
2. Add frontmatter at the top:
   ```
   ---
   title: Your Article Title
   ---
   ```
3. Use the TOC Editor (below) to add it to the sidebar.

---

## Managing the sidebar — TOC Editor

The sidebar is defined in `sidebars.ts`. Do not edit that file by hand. Use the TOC Editor instead.

### Starting the TOC Editor

```
npm run toc-editor
```

Then open `http://localhost:3001` in your browser.

> **Why can't I just open `toc-editor.html` directly from Explorer?**
> The editor needs a Node.js server running behind it to read the `docs/` folder and write `sidebars.ts`. Opening the HTML file directly from Explorer will show empty panels because the browser blocks local file access.

### Using the TOC Editor

The editor has two panels:

| Panel | What it shows |
|-------|--------------|
| **Left — Files in docs/** | Every file and folder that physically exists in `docs/`. Items already in the sidebar are dimmed with a ✓ badge. |
| **Right — sidebars.ts** | The current sidebar structure as a live, editable tree. |

**To add a file to the sidebar:** drag it from the left panel and drop it anywhere in the right panel.

**To add a whole section (folder):** drag the folder from the left panel into the right panel. It creates an empty category — then drag the individual files into it.

**To reorder items:** drag them up or down within the right panel.

**To nest an item deeper (e.g. from level 1 to level 2):** drag it and drop it inside a category. Nesting goes up to 4 levels.

**To move an item shallower:** drag it out of its current category and drop it at the level you want.

**To remove an item from the sidebar:** click the ✕ button on the right of the item. This only removes it from the sidebar — it does not delete the file.

**To rename a section label:** click the bold label text in the right panel and type the new name.

**When done:** click **Save to sidebars.ts**. Docusaurus hot-reloads the sidebar automatically.

### Re-syncing from MadCap Flare's TOC

The current `sidebars.ts` was generated from the MadCap Flare TOC (`TOC.fltoc`), not hand-built in the editor — it mirrors the curated navigation authored there (categories spanning multiple content folders, custom labels, etc.), not a flat per-folder listing.

If `TOC.fltoc` changes in MadCap Flare, re-run:

```
node scripts/build-sidebar-from-toc.js
```

This writes the result to `sidebars-generated.ts` for review (it never overwrites `sidebars.ts` directly, so manual edits made via the TOC editor aren't silently lost). Compare it against the current `sidebars.ts` and copy it over once you've checked it.

---

## Project structure

```
docusaurus/phishaway-administrator/
├── docs/               ← all article .md files
│   ├── intro.mdx       ← homepage (the card grid)
│   ├── release-notes/
│   ├── getting-started/
│   └── ...
├── src/
│   └── css/
│       └── custom.css  ← all visual styling (fonts, sidebar, colors)
├── static/
│   └── img/            ← images used in articles and the homepage
├── sidebars.ts         ← sidebar structure (edit via TOC Editor)
├── docusaurus.config.ts ← site title, navbar, footer
├── toc-editor.js       ← TOC Editor server
├── toc-editor.html     ← TOC Editor UI
└── scripts/
    ├── migrate-to-docusaurus.js   ← MadCap → Markdown migration
    ├── bold-introduction.js       ← bolds <p class="introduction"> lines
    ├── inject-last-update.js      ← backfills last_update frontmatter
    └── build-sidebar-from-toc.js  ← regenerates sidebars.ts from TOC.fltoc
```

---

## Building for production

```
npm run build
```

Output goes to the `build/` folder.

---

## Deployment — for developers

The `build/` folder contains plain static files (HTML, CSS, JS, images). No Node.js is required to serve them. Do not open `index.html` directly from disk — it must be served through a web server.

### Option 1 — Web server (IIS, Nginx, Apache)

1. Run `npm run build` to generate the `build/` folder.
2. Copy the contents of `build/` to your web server's root or a subfolder (e.g. `C:\inetpub\wwwroot\kb\` on IIS).
3. Point your web server at that folder.
4. **Important:** Configure your server to redirect all 404s back to `index.html` so client-side routing works.
   - **IIS:** Add a URL Rewrite rule or a `web.config` with a rewrite for `*` → `index.html`.
   - **Nginx:** Add `try_files $uri $uri/ /index.html;` in your `location` block.
   - **Apache:** Add `FallbackResource /index.html` in your `.htaccess`.

### Option 2 — Packaged into the application source code

1. Ask the docs team to set the correct `baseUrl` in `docusaurus.config.ts` before building — this must match the path your app serves the help files from (e.g. `/help/` or `/docs/`). If served from root, no change needed.
2. Run `npm run build`.
3. Take the `build/` folder and place it in your project the same way you previously incorporated the MadCap HTML output.
4. Serve the folder through your app's embedded or bundled web server — do not reference the HTML files directly from the filesystem.

### Quick local test (no server setup needed)

To verify the build before deploying, run:

```
npx docusaurus serve
```

Then open `http://localhost:3000`. This simulates a production server locally.

---

## Common tasks

| Task | How |
|------|-----|
| Change the site title or navbar | Edit `docusaurus.config.ts` |
| Change fonts, colors, sidebar width | Edit `src/css/custom.css` |
| Add an image to an article | Copy the image to `static/img/`, then reference it as `/img/filename.png` in the article |
| Rename a sidebar section label | Open the TOC Editor, click the bold section name in the right panel, type the new name, Save |
| Reorder sidebar items | Open the TOC Editor, drag items, Save |
| Remove an article from the sidebar without deleting it | Open the TOC Editor, click ✕ on the item, Save |
