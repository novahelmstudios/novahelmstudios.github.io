# Static deployment

`pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm test:export`. Use the pnpm version 10 already selected by GitHub Actions. `pnpm preview` serves the static artifact on http://127.0.0.1:3001.

`output: export`, `trailingSlash: true`, `images.unoptimized: true`; no basePath or assetPrefix for the apex domain. Upload `out/` exactly as the existing `.github/workflows/nextjs.yml` does. Workflow deployment trigger and permissions are preserved. CI adds code/export checks before deployment.

`public/CNAME` contains novahelmstudios.com. Canonicals, sitemap, robots and social metadata use HTTPS on that domain. No DNS, email service, nameserver, SSL or registration settings were modified. Legacy pages use canonical URLs; GitHub Pages has no server redirect engine, so removed projects resolve through 404.html. The local preview server simulates that behavior.

The branch is for review only; no push, merge, or publication is performed by this task.

References reviewed: [Next static export](https://nextjs.org/docs/app/guides/static-exports), [official Pages template](https://github.com/nextjs/deploy-github-pages), and [GitHub custom domain guidance](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages). No hosting configuration outside the repository was changed.
