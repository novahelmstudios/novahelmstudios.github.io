# Architecture

Next.js App Router + React + TypeScript retained. Pages are server components; only the navigation disclosure/current-route state is a client component. `lib/site.ts` centralizes public identity, contact, social links, flagship information, metadata helper, and typed article data. `components/ui.tsx` holds shared heading/action/game/fact components. Native CSS implements the visual system without runtime motion dependencies. Existing Tailwind tooling remains available, but the shell needs no utility generation.

Add genuine news entries to the typed `news` array with title, ISO publication date, category, image, summary and external full-article URL. No fabricated first post. Approved video/gallery content should be added only when assets exist; avoid building empty interactive controls.

No API routes, server actions, middleware, runtime image service, analytics, external scripts, or new cookies. JSON-LD Organization and VideoGame include only public facts. Email is a mailto link. Local package tooling is development only.
