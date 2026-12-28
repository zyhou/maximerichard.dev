# maximerichard.dev

This is the codebase behind [maximerichard.dev](https://maximerichard.dev/), my personal site. Built with Astro, fully static, no client-side framework.

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static output in dist/
pnpm lint     # oxlint
pnpm format   # oxfmt
```

- `src/pages`: home, running, contact, 404 and the dynamic route for MDX pages
- `src/content/pages`: content (About, Info, Links, Uses) in MDX
- `src/content/{projects,running}/*.yaml`: data for the home page projects and `/running/`, checked at build time by `src/content.config.ts`
- `src/components/CopyEmail.astro`: copy-email button (small script, no framework)
- Netlify deploy: build, redirects and headers in `netlify.toml`
