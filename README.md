# NovaHelm Studios Website

Official website for NovaHelm Studios, built with Next.js, TypeScript, and Tailwind CSS.

## Development

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
```

## Deploy

This repository is configured for GitHub Pages using the workflow in `.github/workflows/nextjs.yml`.

The site is published from the `main` branch and builds a static export to `out/`.

## Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4


## Validation and preview

```bash
pnpm lint
pnpm build
pnpm typecheck
pnpm test:seo
pnpm preview
# In another terminal (Microsoft Edge required):
pnpm test:browser
```

The local static preview runs at http://127.0.0.1:3001/. SEO configuration, optional ownership tokens, preview indexing protection, asset generation and release checks are documented in [docs/SEO_IMPLEMENTATION.md](docs/SEO_IMPLEMENTATION.md).
