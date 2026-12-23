# maximerichard.dev

Maxime Richard's personal site. Astro, pnpm. Static, no client-side framework.

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static output in dist/
pnpm lint     # oxlint
pnpm format   # oxfmt
```

- `src/pages`: home, contact, 404 and the dynamic route for MDX pages
- `src/content/pages`: content (About, Info, Links, Setup) in MDX
- `src/components/CopyEmail.astro`: copy-email button (small script, no framework)
- Netlify deploy: build, redirects and headers in `netlify.toml`
