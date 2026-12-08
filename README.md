# EasyQuery.NET Documentation

[![Built with Starlight](https://astro.badg.es/v2/built-with-starlight/tiny.svg)](https://starlight.astro.build)

The official documentation site for **EasyQuery.NET** — a data‑management framework for .NET applications. This repository contains the full documentation content (getting started, fundamentals, tutorials, how‑tos, the Data Model Editor guide, release notes, and the frozen API references of versions 4.x and 5.x; the current API reference is generated at build time) and the Astro project that builds it into a static site.

The published site is served at **https://docs.korzh.com/easyquery-net/**, through the [docs-hub](https://github.com/korzhcom-content/docs-hub) site (see [Served at docs.korzh.com](#served-at-docskorzhcom)).

## Approach

The site is a static documentation site built with [Astro](https://astro.build) and the [Starlight](https://starlight.astro.build) docs framework.

It is intentionally **content‑driven**: you add and edit Markdown/MDX, and the navigation builds itself.

- All content lives under `src/content/docs/` as `.md` / `.mdx` files.
- The **sidebar is generated from the folder tree** (`tools/get-sidebar.js`), not hand‑maintained in config. Folder labels come from a `__section.md` heading, and ordering comes from `sidebar.order` in article frontmatter / `frontmatter.json` in folders. A few entries are listed by hand in `astro.config.mjs`: Introduction, End-user's guide, and the API reference link.
- During the build, **section landing pages (`index.md`) are generated** from each `__section.md` (`tools/add-indexes.js`), including auto‑built "In this section" and "Subsections" link lists.
- A small rehype plugin rewrites internal links to the deployment base path (`/easyquery-net`), so links are authored root‑relative.

The site is built under the base path `easyquery-net` and output to `./dist/easyquery-net`.

## Local development

Requires Node.js 22+, npm and the .NET SDK 10 (for the API reference; `dotnet tool restore` once). All commands run from the repository root:

| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at `localhost:4321` (pages live under `/easyquery-net`) |
| `npm run start` | Same as `dev`, but opens the browser automatically |
| `npm run build` | Build the API reference (see below), generate section indexes, then build the production site to `./dist/easyquery-net` |
| `npm run preview` | Preview the production build locally |
| `npm run generate:indexes` | Regenerate section `index.md` files without a full build |
| `npm run check` | Crawl the **running** dev server for broken links |

`npm run build` is **not** plain `astro build`. `npm run dev` neither builds the API reference nor regenerates the indexes: run `npm run apiref:build` once to see the API reference in the dev server.

To validate internal links at build time, set `CHECK_LINKS` to enable the links validator (PowerShell):

```powershell
$env:CHECK_LINKS=1; npm run build
```

## API reference

The API reference at `/easyquery-net/api/` is **generated at build time** — nothing of it is committed, and there is nothing to edit by hand. `npm run build` first runs `tools/apiref/build-api.mjs`, which downloads the NuGet packages of EasyQuery.NET and EasyData at the versions recorded in `tools/apiref/apiref.json`, takes one target framework per package (`netstandard2.0`, else `net461`; a family's `frameworks` in `apiref.json` names another for a package whose newer builds have types the older one lacks — `net8.0` for `Korzh.EasyQuery.AspNetCore`, where `MapEasyQuery` lives, and for `Korzh.EasyQuery.EntityFrameworkCore.Relational`), runs docfx (a local dotnet tool pinned in `.config/dotnet-tools.json`) and writes the HTML to `public/api/` (git-ignored), which Astro copies into the site. The pages carry the docs site's logo (light and dark) and favicon, and the logo leads to the docs hub (`hub` in `apiref.json`). `tools/apiref/docfx-main.css` gives them the docs site's fonts, colours, header and footer; the navbar ends with the site's header links from `links.js`, and type pages leave out docfx's Inherited Members list. If a download, docfx or the output check fails, the build fails and Netlify keeps the previous deploy.

docfx 2.82.0 needs the **.NET SDK 10** — `global.json` pins it, because on the .NET 11 runtime docfx loads no assembly. Netlify's build image ships only SDK 8, so there the script installs SDK 10 with `dotnet-install.sh` first (a few seconds; the whole API step takes about a minute).

| Command | Action |
| :-- | :-- |
| `npm run apiref:check` | Report, per family, whether nuget.org has a newer stable release |
| `npm run apiref:check -- --write` | Same, and record the new versions in `apiref.json` |
| `npm run apiref:build` | Build only the API reference into `public/api/` (the docfx log goes to `docfx.log`) |
| `npm run test:apiref` | Run the scripts' unit tests |

Updating the reference after a release is a change of the versions in `apiref.json`: `apiref:check -- --write`, `npm run build` and look at the result, then a pull request with that one file. A family is updated only when all its packages have the new version (otherwise "not ready"); a version older than the recorded one is never taken (a stale registry answer); a major version change stops the check.

How the reference is laid out:

- Pages sit directly in `api/`, one per type, named by its uid: `api/Korzh.EasyQuery.Services.EasyQueryManager.html`, generics as `ObjectGraph-1.html`, nested types as `Query.Error.html`. The namespace tree is docfx's sidebar; its navbar links back to the docs.
- The docs sidebar's "API reference" entry links to `/api/index.html` (Starlight prepends the base). It names `index.html` because docfx pages load their assets by relative links, and with `trailingSlash: "never"` a link to `api/` would lose the slash.
- On Netlify, Pretty URLs answer `api/Korzh.EasyQuery.Services.EasyQueryManager.html` with a 301 to `api/korzh.easyquery.services.easyquerymanager` (lower case, no extension); the pages then load normally.
- The API pages are not in the site's own search (Pagefind indexes only Starlight pages); docfx has its own search box.

Older references in the content folder:

- The earlier, committed Markdown reference of 7.x (`src/content/docs/api-reference/`) is gone. Its URLs redirect to the generated pages on docs.korzh.com (the `docs-hub` repository's `_redirects`, made by its `tools/maps/net-api-map.mjs`).
- `api-reference-4x/`, `api-reference-5x/` and `api-reference-previous-versions/` are frozen references of old versions. They are still built, so direct links keep working, but they are not in the sidebar.
- Link to an API page from an article as `/api/<Uid>.html` (e.g. `/api/Korzh.EasyQuery.Services.IQueryStore.html`); the link check (`CHECK_LINKS=1`) skips `api/`.

## Dependencies

This is a self‑contained Astro project — there are **no git submodules and no sibling repositories required** to build it. All dependencies are npm packages declared in `package.json`, most notably:

- `astro` + `@astrojs/starlight` — site framework and docs theme.
- Starlight theme/plugins wired in `astro.config.mjs`: `starlight-theme-rapide`, `starlight-image-zoom`, and `starlight-links-validator` when `CHECK_LINKS` is set. (`starlight-showcases` is installed but not enabled.)
- Code‑block rendering: `@expressive-code/plugin-line-numbers` (configured in `ec.config.mjs`).
- Build/content tooling: `gray-matter`, `glob`, `fs-extra`, `unist-util-visit`, `sharp`, `@olton/spider` (link crawler), `@olton/terminal`.

Outside npm, the API reference needs **docfx** 2.82.0 (a local dotnet tool, `.config/dotnet-tools.json`) and the **.NET SDK 10** (`global.json`); see [API reference](#api-reference). The API packages themselves are downloaded from nuget.org at build time.

The repository it depends on at runtime is, in effect, **docs-hub**, which serves this documentation at docs.korzh.com through a Netlify rewrite (see below).

## Contributing & branching

- **Never push directly to `main`.** All changes to `main` must go through a **Pull Request**.
- Day‑to‑day work happens on `dev` (and feature branches), which is also deployed for preview/review.

## Deployment

Deployment is handled by **Netlify** and triggered automatically on branch changes, through two Netlify sites:

- **`main`** — production documentation, site `easyquerynet-docs-astro`.
- **`dev`** — staging of in‑progress docs, site `easyquerynet-docs-dev`, which also builds a **deploy preview for every pull request** (`deploy-preview-<n>--easyquerynet-docs-dev.netlify.app`).

Both build with `npm run build` and publish `dist` (the site is built into `dist/easyquery-net/`, so its pages live under `/easyquery-net/`). A doc change reaches the web only once it is merged into `main`.

Astro caches rendered Markdown in `node_modules/.astro`, and Netlify keeps that cache between builds. After a change to a file under `plugins/`, deploy with **Deploys → Trigger deploy → Clear cache and deploy site**, or the old output is republished.

### Served at docs.korzh.com

Readers reach this site at **https://docs.korzh.com/easyquery-net/**. docs.korzh.com is a separate Netlify site, [docs-hub](https://github.com/korzhcom-content/docs-hub): its `_redirects` proxies `/easyquery-net/*` to this site's deploy with a `200!` rewrite, so the pages appear under docs.korzh.com while this stays a separate repository and deploy. That is why the project is built under the `easyquery-net` base path — it must match the hub's rule.

The previous address, `https://korzh.com/easyquery/docs`, redirects permanently to the same page on docs.korzh.com once the move is live. **Until then**, `main` (production) still serves the previous build under `/easyquery/docs`, which korzh.com proxies as before, while `dev` and the deploy previews already use `/easyquery-net`.

## Redirects

- Within this site, the root `netlify.toml`: `/` → `/easyquery-net/introduction` (the documentation entry page). Add an entry there when an article is moved or renamed.
- The old korzh.com addresses and the old Markdown API reference pages are redirected outside this repository: korzh.com's own `_redirects` (website repo) sends `https://korzh.com/easyquery/docs/…` to the same page on docs.korzh.com, and docs-hub's `_redirects` holds the API page maps and the redirects for retired URLs.
- `src/content/docs/_redirects` lists earlier moves but is **not published**: Netlify reads `_redirects` only from the publish root, and this file stays in the content folder (its rules answer 404). Put a working redirect into `netlify.toml` instead.
