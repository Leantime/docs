# Leantime Documentation

Source of [docs.leantime.io](https://docs.leantime.io), built with [Astro Starlight](https://starlight.astro.build/).

## Editing a page

**Read [CONTRIBUTING.md](CONTRIBUTING.md) first.** It has the writing rules, the page structure, when to use which component, and the words we use, so every page reads the same way.

Pages are Markdown files in [`src/content/docs/`](src/content/docs/). The file path is the URL:
`src/content/docs/installation/docker.md` → `https://docs.leantime.io/installation/docker/`.

Every page starts with front matter:

```markdown
---
title: Docker based Installation
description: One or two sentences for search results and link previews (about 150 characters).
---

Page content starts here. Don't repeat the title as a "# " heading; Starlight renders it.
```

- Link to other pages by their URL: `[Docker](/installation/docker/)`, `[a section](/installation/docker/#volumes)`.
- Images go in `public/_images/` and are linked as `/_images/...`.
- The menu lists pages by name in [`astro.config.mjs`](astro.config.mjs). Add a new `using-leantime/` page to a group in `USE_LEANTIME_GROUPS` (the build stops and names any page that isn't placed), a `getting-started/` page to `START_HERE` (or `WORK_TYPES` for the examples), and other pages to `sidebar`. Add a `knowledge-base/` page to `CONCEPT_PAGES`. Only `api/classes/` pages appear automatically.

## Running it locally

Requires Node.js 24 (the same version the build, CI and the Dockerfile use).

```bash
npm ci
npm run dev       # live preview at http://localhost:4321
npm run build     # checks headings, then builds dist/; fails on heading problems or broken internal links
npm run preview   # serve the production build
```

## Publishing

Every pull request is built by the **Build docs** workflow, which also checks all internal links.

docs.leantime.io is served from Coolify, which builds the `Dockerfile`: `npm ci && npm run build` on Node.js 24, then nginx serves `dist/` with the settings in `nginx.conf` (real 404s, `.md` copies as text, long caching for `/_astro/`). If the build fails, the site that's live stays live. Merging to `master` doesn't publish anything yet: redeploy the docs resource in Coolify.

To try the same image locally:

```sh
docker build -t leantime-docs . && docker run --rm -p 8080:80 leantime-docs
```

Then open http://localhost:8080.

The **🚀 Deploy Docs** workflow uploads over FTP, which no longer reaches docs.leantime.io (Cloudflare in front of it doesn't pass FTP). Don't use it.

## Search engines and AI tools

Each page is static HTML with its own title, description, canonical URL and structured data (schema.org `TechArticle` and `BreadcrumbList` on every page except the home page, plus site-wide `Organization`, `WebSite` and `SoftwareApplication` in `astro.config.mjs` and `src/routeData.ts`). The build also writes `sitemap-index.xml`, `robots.txt` and `llms.txt`, `llms-full.txt` and `llms-small.txt` for AI assistants, and a plain Markdown copy of each page (`/path.md`, not for the home page or drafts).

Old docsify links (`/#/installation/docker`, `?id=section`) are redirected in the browser.

Section folders with no page of their own (`/installation/`, `/using-leantime/`, …) redirect to a page in that section. The list is the `map` at the top of `nginx.conf`. If a section gets its own page, delete its line there (see CONTRIBUTING.md).

## License

The documentation is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Code examples may be used without credit. The generated API reference in `src/content/docs/api/classes` follows Leantime's AGPLv3 license. Contributions are licensed under CC BY 4.0 too. See [LICENSE](LICENSE).
