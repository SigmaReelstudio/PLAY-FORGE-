# PLAYFORGE — Phase 1A: Foundation & Website

A browser-based gaming platform, inspired by Roblox. This phase delivers the
public-facing website: homepage, discovery, creator dashboard UI, and a demo
auth flow. No playable games are implemented yet — that's Phase 1B.

Built with plain HTML5, CSS3 and vanilla JavaScript. No build step, no
Node.js, no paid services, no required backend. Everything runs as static
files, which makes it a direct fit for GitHub Pages.

## Structure

```
PLAYFORGE/
├─ index.html        Homepage — hero, trending, categories, recently added, creator promo
├─ discover.html      Game discovery — working search, category filters, tabs, favourites
├─ create.html        Creator dashboard UI — templates, new project form, My Projects
├─ login.html         Demo login / sign-up interface (clearly labeled, no real auth)
├─ css/
│  ├─ style.css       Design tokens, reset, nav, footer, buttons, game cards
│  └─ pages.css       Page-specific layout: hero, discover, dashboard, auth
├─ js/
│  ├─ data.js          Shared mock game catalogue + inline icon library
│  ├─ app.js           Nav behaviour, toasts, favourites/recents storage, card rendering
│  ├─ discover.js       Search, filter and sort logic for discover.html
│  └─ create.js         Template selection + local project CRUD for create.html
├─ assets/
│  ├─ images/          Reserved for future real artwork (currently unused — thumbnails
│  │                    are generated with CSS gradients, so there's nothing to break
│  │                    if images are slow to load or missing)
│  └─ icons/            Reserved for future icon assets (current icons are inline SVG)
└─ README.md
```

## Design direction

The visual identity is a premium gaming platform: deep midnight surfaces
with electric purple and blue neon accents. The primary accent gradient
(`--gradient-ember`, retained as a compatibility variable name) runs from
purple (`#8B5CF6`) to electric blue (`#3B82F6`); brighter blue and lavender
are used for focus states, links, highlights and secondary emphasis.
Headlines use **Sora**; body and UI text use **Inter**.

Game thumbnails are procedurally generated CSS gradients (one per game
"theme"), not image placeholders — so the site never shows a broken image
icon or an empty gray box, on GitHub Pages or anywhere else.

## Running locally

No install needed. Open `index.html` directly in a browser, or serve the
folder with any static server, e.g.:

```
npx serve .
```

or in Python:

```
python3 -m http.server
```

## Deploying to GitHub Pages

1. Push the contents of this folder to a GitHub repository (the `PLAYFORGE/`
   folder contents should be at the repo root, or in `/docs` if you prefer
   that Pages source option).
2. In the repo, go to **Settings → Pages**, set the source to the branch
   (and folder) you pushed to.
3. GitHub will publish the site at `https://<username>.github.io/<repo>/`.

All CSS, JS and internal links use **relative paths** (`css/style.css`,
`discover.html`, etc. — never a leading `/`), so the site works correctly
whether it's served from a domain root or from a project subpath like
`/PLAYFORGE/`.

## What's functional in this phase

- **Search & filtering** on `discover.html` actually filters the mock
  catalogue by title/category, by category pill, and by tab (Trending /
  Popular / Recently added / Favourites).
- **Favourites** are saved in `localStorage` and persist across pages.
- **Recently played** tracks the last games you opened, also via
  `localStorage`.
- **Creator dashboard** lets you pick a template and create a named project;
  projects are saved in `localStorage` and listed under "My Projects" with
  Open/Delete actions.
- **Demo login/sign-up** runs entirely client-side — there is no backend,
  no password storage, and no real account creation. This is labeled clearly
  in the UI.
- Anything not yet built (Marketplace, the visual editor, an AI generator,
  social login) shows a clear "coming in a later phase" toast instead of a
  dead link or a silent no-op.

## Not included in this phase (by design)

- Playable games (Phase 1B).
- A real visual game editor or AI game generator.
- Any real backend, database, or authentication system.
