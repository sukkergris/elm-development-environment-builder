# Elm Devcontainer Documentation

This directory contains static HTML developer and operational documentation for the
Elm Devcontainer Foundation project, following the same static HTML documentation pattern
used across our repositories.

Each topic has its own directory with an `index.html` file, and the root landing page is
`docs/index.html`.

## Open with VS Code Live Server

1. Open this repository in VS Code.
2. Install the **Live Server** extension (`ritwickdey.liveserver`) if it is not already installed.
3. Open `docs/index.html` in the editor.
4. Right-click the editor tab and select **Open with Live Server**.
5. Live Server will open a local browser window (typically `http://127.0.0.1:5500/docs/index.html`).

The pages use relative links and `docs/shared/styles.css`, so serving either the repository root
or the `docs/` folder works out of the box.

## Adding a page

1. Create a folder under `docs/`, for example `docs/my-topic/`.
2. Add an `index.html` file in that folder.
3. Link `../shared/styles.css` from the `<head>` section:
   ```html
   <link rel="stylesheet" href="../shared/styles.css" />
   ```
4. Follow the standard page structure:
   - `<p class="breadcrumb"><a href="../index.html">← Developer docs</a></p>`
   - `<span class="eyebrow">Category</span>`
   - `<h1>Title</h1>`
   - `<p class="subtitle">Summary description</p>`
5. Add a feature card with relevant `<span class="tag">...</span>` tags in `docs/index.html`.
6. Keep the page static: HTML, CSS, and vanilla JavaScript only.
