# Harry Tran — personal website

[![CI](https://github.com/harrytran001/personal-website/actions/workflows/ci.yml/badge.svg)](https://github.com/harrytran001/personal-website/actions/workflows/ci.yml)
[![Deploy](https://github.com/harrytran001/personal-website/actions/workflows/deploy.yml/badge.svg)](https://github.com/harrytran001/personal-website/actions/workflows/deploy.yml)
[![CodeQL](https://github.com/harrytran001/personal-website/actions/workflows/codeql.yml/badge.svg)](https://github.com/harrytran001/personal-website/actions/workflows/codeql.yml)

An editorial-style personal site rebuilt as a typed, component-driven React
app and shipped to GitHub Pages.

## Stack

| Tool        | Version     |
| ----------- | ----------- |
| React       | `19.2.x`    |
| Vite        | `8.0.x`     |
| TypeScript  | `6.0.x`     |
| ESLint      | `10.4.x` (flat config) |
| pnpm        | `>=11.0`    |
| Node.js     | `>=24` (current active LTS — enforced via `engines` + `.nvmrc`) |

No CSS framework — the editorial palette and animations are vanilla CSS
custom properties + `IntersectionObserver`. Fonts (Playfair Display, Inter,
JetBrains Mono) are loaded from Google Fonts.

## Getting started

```sh
pnpm install
pnpm dev          # http://localhost:5173
pnpm build        # type-check then build to ./dist
pnpm preview      # serve the built bundle locally
pnpm lint
pnpm typecheck
```

## Project layout

```
src/
  components/        Presentational React components (one per section)
    icons.tsx        Inline SVG icon set
    text.tsx         <Metric> and <Kw> highlight helpers
  data/
    content.tsx      All copy — name, stats, skills, experience, projects, OSS
  hooks/
    useTheme.ts          Persisted light/dark theme + OS preference
    useScrollReveal.ts   IntersectionObserver-driven fade-up reveals
    useHeroParallax.ts   Damped scroll parallax on the hero name
  styles/index.css   Editorial design tokens, layout, reveal system, dark mode
  App.tsx            Composes the page
  main.tsx           React 19 root
```

To change copy or links, edit `src/data/content.tsx` — everything else
re-renders from there.

## Deployment — GitHub Pages

Deployment is fully automated by `.github/workflows/deploy.yml`:

1. Push to `main` (or manually run the workflow).
2. The `build` job installs deps, lints, and runs `pnpm build` with
   `BASE_PATH` set from `actions/configure-pages` — so the bundle works
   correctly whether this is a **user/org page** (`<user>.github.io`) or a
   **project page** (`<user>.github.io/<repo>/`).
3. The `deploy` job publishes `./dist` via `actions/deploy-pages`.

One-time setup on GitHub:

1. Open the repo → **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main`. The site URL appears in the deploy job's output and on
   the Pages settings page.

## Security & dependency hygiene

- **Dependabot** (`.github/dependabot.yml`) — weekly grouped PRs for npm
  packages and GitHub Actions. React, Vite, ESLint, and `@types/*` are
  grouped to reduce PR noise; major version bumps are isolated.
- **CodeQL** (`.github/workflows/codeql.yml`) — runs on push/PR and on a
  weekly schedule, analysing JavaScript/TypeScript source **and** Actions
  workflows with the `security-and-quality` query suite.
- **CI** (`.github/workflows/ci.yml`) — lint + typecheck + build on every
  pull request and push to `main`.

## License

MIT — see [`LICENSE`](./LICENSE).
