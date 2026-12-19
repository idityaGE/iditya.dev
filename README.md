# iditya.dev

Aditya Maurya’s portfolio and technical writing. The site builds to HTML, CSS and browser JavaScript in `out/`. No application server or credentials are needed in production.

## Development

Use Node.js 22.18+ and Bun 1.4+.

```sh
bun install --frozen-lockfile
bun run dev
```

Open http://127.0.0.1:3000/. Changes rebuild the site; refresh the browser to see them. Pass `--port 4218` to use a different port.

## Welcome

Opening the homepage shows a short typed greeting. The visit count stays in this browser under `localStorage["iditya.visits"]`. Refreshing, following internal or section links, and navigating through browser history skip the greeting without counting another visit. Click, scroll or press a key to skip it. Reduced motion shows the complete message with a still portrait.

## Command menu

Press **⌘ K** or **Ctrl K** to search pages, project stacks, article topics and actions. Use ↑ / ↓ to move, Enter to choose and Esc to close. Search for “shortcuts” to turn the single-letter keys on or off: H for home, P for projects, B for writing, W for proof of work and D for theme.

## Content

- `site/` contains the page templates, home sections, project notes, card illustrations and the public contribution snapshot. The to-do page links to completed work rather than importing private Notion notes.
- `config/project.config.ts` and `content/projects/` supply project metadata and case studies. `content/blogs/` contains the articles. Only published posts appear in the archive and feeds.
- `public/` contains the stylesheets, scripts, fonts, artwork and demo media.

## Production preview

```sh
bun run build
bun run start
```

Serve `out/` from the domain root with directory indexes and `404.html` for missing paths. The feeds and sitemap use `https://iditya.dev/`.
