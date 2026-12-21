# maximerichard.dev

Site personnel de Maxime Richard. Astro, pnpm. Statique, sans framework côté client.

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # sortie statique dans dist/
pnpm lint     # oxlint
pnpm format   # oxfmt
```

- `src/pages` : accueil, contact, 404 et la route dynamique des pages MDX
- `src/content/pages` : contenu (À propos, Infos, Liens, Setup) en MDX
- `src/components/CopyEmail.astro` : bouton de copie du mail (petit script, pas de framework)
- Déploiement Netlify : `netlify.toml`, redirections et en-têtes aussi dans `netlify.toml`
