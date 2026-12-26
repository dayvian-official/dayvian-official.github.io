# Dayvian website

The public website, served by GitHub Pages from the root of `main`. Plain HTML, CSS and JavaScript with no build step. A push to `main` publishes it.

This repository is public. Product source, plans and configuration do not belong here.

Preview locally with `python -m http.server 8080`, then open http://localhost:8080.

`assets/ds/` holds the tokens and component styles, copied from the Dayvian design system. Do not edit them here. Page layout is in `assets/site.css`, and the workspace preview is in `assets/preview.js`. `index.html` loads both with `?v=` and a date: raise it when either file changes, or a browser shows the new page with an old copy of them.

The Outfit typeface is used under the SIL Open Font License, see `assets/ds/fonts/Outfit-LICENSE.txt`.

## Licence

Proprietary. Copyright 2026 ProjectSource, all rights reserved. See `LICENSE.txt`.
