# NovaHelm Studios

Official studio website, built with Next.js 15, React 19, TypeScript and locally hosted Rajdhani and Play. Static export for **https://novahelmstudios.com/** on GitHub Pages.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm build
pnpm typecheck
pnpm test:export
pnpm preview
```

Preview runs at http://127.0.0.1:3001 and serves the exported artifact, including custom 404 pages. Requires Python 3. Use pnpm 10 and Node 20+ as in existing CI.

With the preview running:

```sh
pnpm test:browser
pnpm test:performance
```

Browser checks default to installed Microsoft Edge. Set `BROWSER_CHANNEL=chrome` or install the matching Playwright browser and adapt the launch channel. Performance checks require Node 22.19+ and use `CHROME_PATH` if provided. Reports and screenshots go to `docs/`.

Edit public information, verified links, and dated article data in `lib/site.ts`. Do not add unverified Steam IDs, release platforms, game features, or placeholder news. Design tokens and responsive rules are in `app/globals.css`.

The existing `.github/workflows/nextjs.yml` deploys `out/` from main. Review the feature branch before merging. This redesign has not been published.

See [redesign report](docs/WEBSITE_REDESIGN_REPORT.md), [research](docs/design/research.md), [deployment](docs/engineering/deployment.md), and [asset requirements](docs/design/asset-requirements.md).
