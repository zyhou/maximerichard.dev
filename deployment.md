# After the deployment

What is left to do once the Astro site is live on [maximerichard.dev](https://maximerichard.dev/). Delete this file when everything is checked.

## Site

- [ ] Open the site in a browser that visited the old one: the new site shows up, after one reload at most
- [ ] Look at the pages in Safari and Firefox, desktop and phone
- [ ] Uses page: update the content. It mentions Twitch and an old Linux setup, and links to some `.fr` shops

## Google

- [ ] [Search Console](https://search.google.com/search-console), Sitemaps: remove `sitemap.xml`, submit `https://maximerichard.dev/sitemap-index.xml`
- [ ] URL inspection: request indexing for `/`, `/about/` and `/uses/`
- [ ] [Rich Results Test](https://search.google.com/test/rich-results): test `https://maximerichard.dev/about/`, it must detect a `ProfilePage` without errors
- [ ] A week or two later: look at the Pages report for 404s and redirect errors

The sitemap changed name, from `/sitemap.xml` to `/sitemap-index.xml`. There is no redirect, so the old address returns a 404.

## Bing

- [ ] [Webmaster Tools](https://www.bing.com/webmasters), Sitemaps: remove `sitemap.xml`, submit `https://maximerichard.dev/sitemap-index.xml`. Bing can import the site from Search Console
- [ ] Webmaster Tools, URL Submission: submit `/`, `/about/` and `/uses/`. Copilot relies on the Bing index

## Brave

- [ ] [Submit URL](https://search.brave.com/submit-url): submit `https://maximerichard.dev/` and `https://maximerichard.dev/about/`

## Social networks

- [ ] [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/): inspect `https://maximerichard.dev/` to refresh the cached card, then check the title, description and image
- [ ] X: paste the link in a draft post to check the card. There is no refresh tool, so an old card can stay for a few days
- [ ] GitHub, LinkedIn, X and npm profiles: the website link points to `https://maximerichard.dev/`
- [ ] Announce the new site

## Cleanup

- [ ] Vercel: disconnect the project from this repository if it is no longer used

## If something breaks

In Netlify, open Deploys, pick the deploy from October 4, 2021 (the last Gatsby one) and publish it again.
