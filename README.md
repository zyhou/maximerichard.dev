# maximerichard.dev

This is the codebase behind [maximerichard.dev](https://maximerichard.dev/), my personal site. Built with Astro, fully static, no client-side framework.

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static output in dist/
pnpm lint     # oxlint
pnpm format   # oxfmt
```

- `src/pages`: home, running, music, reading, contact, 404 and the dynamic route for MDX pages
- `src/content/pages`: content (About, Info, Links, Uses) in MDX
- `src/content/{projects,running,music}/*.yaml`: data for the home page projects, `/running/` and `/music/`, checked at build time by `src/content.config.ts`
- `src/content/reading/<year>.yaml`: the links of `/reading/`. `pnpm add-link <url> ["note"] ["title"]` adds one, commits, pushes and notifies once it is online (`--local` only writes the file). On macOS, add `scripts/raycast` as a Raycast script directory and give "Add to Reading" a hotkey: it publishes the active Chrome tab
- `src/components/CopyButton.astro`: click-to-copy button for the email address and the RSS feed (small script, no framework)
- Netlify deploy: build, redirects and headers in `netlify.toml`
