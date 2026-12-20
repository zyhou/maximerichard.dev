# maximerichard.dev

Site personnel de Maxime Richard. Astro + îlots React, pnpm.

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # sortie statique dans dist/
pnpm lint     # oxlint
pnpm format   # oxfmt
```

- `src/pages` : accueil, contact, 404 et la route dynamique des pages MDX
- `src/content/pages` : contenu (À propos, Infos, Liens, Setup) en MDX
- `src/components/CopyEmail.tsx` : seul îlot React (copie du mail)
- Déploiement Netlify : `netlify.toml`, redirections dans `public/_redirects`
