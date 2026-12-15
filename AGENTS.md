# AGENTS.md

Guide for any agent or contributor working in this repository. Keep it up to date, especially the "Current status" section.

## Project

Personal portfolio of Juan Escobar, web developer (JavaScript, Vue 3). Design concept: "Reactive State", a site that reacts to every visitor gesture (cursor, scroll, click) with giant typography, per-module color and transitions.

Visual reference: `docs/design/` (static HTML mockups of every section, the mobile views and the transition) and `docs/design/animation-notes.md` (animation and interaction per section).

## Language policy

- The whole repository is in English: code (identifiers, file names, route names), comments, commit messages, tags, `CHANGELOG.md`, `README.md`, this file, notes in `docs/` and test descriptions.
- What the visitor sees stays in Spanish: UI copy, `<title>` and meta tags, `lang="es"` and the public URLs (`/proyectos`, `/sobre-mi`, `/habilidades`, `/experiencia`, `/contacto`, `/archivo`).
- Code identifiers are English and map to the Spanish slugs, for example `{ id: 'about', path: '/sobre-mi' }`. Data in `src/content/` uses English keys and Spanish values.
- The mockups in `docs/design/` keep their Spanish copy because it is the real site text.

## Stack

- Vue 3 (`<script setup>`), strict TypeScript, Vite, Vue Router.
- Styling: native CSS with tokens (`src/assets/styles/tokens.css`) and `<style scoped>`. No utility frameworks.
- Animation: GSAP (ScrollTrigger, SplitText) and Lenis. Heavy effects: matter.js (Skills physics) and OGL (project preview distortion), both lazy loaded from `src/effects/`.
- Prerendering: `vite-ssg` and `@unhead/vue` for titles and meta.
- Quality: oxlint, ESLint, Prettier, `vue-tsc`, Vitest, Playwright with axe.
- Package manager: pnpm. Node 24 (`.nvmrc`).

## Commands

| Command                             | Purpose                                                        |
| ----------------------------------- | -------------------------------------------------------------- |
| `pnpm install`                      | Installs dependencies and activates the git hooks              |
| `pnpm dev`                          | Development server                                             |
| `pnpm build`                        | Type-checks and generates the prerendered `dist/`              |
| `pnpm preview`                      | Serves `dist/`                                                 |
| `pnpm lint` / `pnpm lint:check`     | Lint with fixes / check only                                   |
| `pnpm format` / `pnpm format:check` | Prettier                                                       |
| `pnpm type-check`                   | `vue-tsc --build`                                              |
| `pnpm test:unit`                    | Vitest                                                         |
| `pnpm test:e2e`                     | Playwright                                                     |
| `pnpm release`                      | Bumps the version, generates the CHANGELOG and creates the tag |

## Code conventions

- Components in `PascalCase`, composables named `useXxx` in `src/composables/`, typed content in `src/content/`.
- All content lives in `src/content/` as typed data. It is fictional placeholder data (made-up companies, `example.com` addresses) until real content replaces it; never hardcode copy in components that belongs to the content files.
- CSS uses only variables from `tokens.css`; no loose colors or easing curves.
- Every animation respects `prefers-reduced-motion` and is cleaned up on unmount (`gsap.context().revert()`).
- Animate only `transform` and `opacity`.
- No custom cursor or proximity effects under `(hover: none)`.
- Accessibility: native elements (`button`, `a`), visible 2 px lime focus ring, AA contrast, mobile menu with focus trap and Esc to close.

## Navigation architecture

- The home page is a single scroll with six sections: home, projects, about, skills, experience, contact.
- Each section has its own URL (`/`, `/proyectos`, `/sobre-mi`, ...). Opening a URL scrolls to its section, and scrolling updates the URL with `router.replace`, without a transition.
- Real routes: `/archivo` (full listing) and `/proyectos/:slug` (case study). Only switching between views uses the "Recompile" transition.
- Each section declares `data-theme`; crossing 50% of the viewport updates `--bg`, `--fg` and `--accent` on `body`.

## Git, commits and versioning

- Commits are authored by the repository owner (local git config). Never add `Co-Authored-By` trailers or mentions of tools or assistants in commits, tags, changelog, documentation, code or metadata.
- Conventional Commits 1.0: `type(scope): description`, in English, imperative mood.
  - Types: `feat`, `fix`, `perf`, `refactor`, `style`, `test`, `docs`, `build`, `ci`, `chore`, `revert`.
  - Suggested scopes: `hero`, `projects`, `about`, `skills`, `experience`, `contact`, `cursor`, `loader`, `transition`, `router`, `tokens`, `content`, `deps`, `config`.
  - Breaking changes: `!` after the scope or `BREAKING CHANGE:` in the footer.
  - The `commit-msg` hook validates with commitlint (body lines up to 100 characters); the `pre-commit` hook runs lint-staged.
- Semantic Versioning 2.0 applied to the site:
  - MAJOR: public URLs change or the site is fully redesigned.
  - MINOR: new sections, routes or effects (`feat`).
  - PATCH: fixes, performance and visual tweaks (`fix`, `perf`, `style`).
  - During development use `0.y.z`: every closed phase bumps the minor. `1.0.0` is the first public deployment with real content.
- One commit per logical unit of work; one release (`pnpm release`) when a phase closes.
- The remote is `origin`, the private GitHub repository `scobjuan/portfolio`, over HTTPS using the GitHub CLI as a repository-local credential helper (no SSH key is registered for it). Do not push unless explicitly asked.

## Documentation

- `README.md`, `AGENTS.md`, `CHANGELOG.md` and every `.md` under `docs/` are written in plain Markdown, in English, without emojis.

## Phase roadmap

- [x] Phase 0 - Setup: scaffold, dependencies, tokens, hooks, documentation (v0.1.0).
- [x] Phase 1 - Foundation (v0.2.0): fonts, layout, `AppHeader`, `MobileMenu`, `AppCursor`, `AppLoader`, Lenis, grain, `useSectionTheme`, `useSectionRoute`.
- [x] Phase 2 - Home sections (static + GSAP) (v0.3.0): hero, projects, about, skills (static version), experience, contact.
- [x] Phase 3 - Project routes (v0.4.0): `/archivo`, `/proyectos/:slug` and the "Recompile" transition.
- [x] Phase 4 - Polish (v0.5.0): mobile, accessibility, performance, prerender, meta/OG, sitemap, E2E and axe passing.
- [x] Phase 5 - Heavy effects (v0.6.0): matter.js physics in Skills and OGL WebGL distortion on the project preview, lazy loaded and disabled on touch or with reduced motion.
- [ ] Phase 6 - Deployment, CI/CD and real content:
  - Cloudflare Workers static assets, domain `juescobare.com`, real data.
  - GitHub Actions: `ci.yml` (lint, types, unit, build, E2E and commitlint on PRs) and `deploy.yml` (preview per PR and production on `main` after CI, using `wrangler-action`; secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`). `main` protected, requiring green CI.
  - GitHub Release with CHANGELOG notes when a tag is published.
  - VPS portability: serve `dist/` with Nginx or Caddy; alternative rsync-over-SSH deploy job, disabled until a server exists.

## Current status

- Phase in progress: Phase 5 is closed (v0.6.0). The next one is Phase 6 (deployment, CI/CD and real content).
- Done in Phase 5: matter.js physics for the Skills pile (`src/effects/skillsPhysics.ts`: pills fall in one by one, can be dragged and thrown, cursor label "Arrastra", simulation runs only while the section is on screen) and OGL WebGL distortion on the project preview (`src/effects/projectPreviewGL.ts`: wave and RGB split driven by pointer speed, distorted cross-fade between projects). Both are separate chunks fetched with `import()` when their section is reached, only for a mouse pointer without reduced motion; otherwise the static pile (GSAP drop-in) and the CSS preview stay. E2E coverage in `e2e/effects.spec.ts`.
- Next step: the optional `www` redirect and Email Routing, then the content items below. Search Console and Bing Webmaster Tools are set up. The site is live at https://juescobare.com since the first deploy on 2026-12-08 (Deploy run with CI green, custom domain attached, 404 status checked).
- Done in Phase 6 so far:
  - 2026-12-07: real profile, skills, experience and the four projects (Vue Warden, TicketBoost, Polla mundialista, LithiumNvim) with screenshots; `images` support in the project page, list, preview and WebGL effect; the results section is hidden when a project has none.
  - 2026-12-08: domain `juescobare.com` bought on Cloudflare Registrar; repository secrets `CLOUDFLARE_API_TOKEN` (template "Edit Cloudflare Workers", zone limited to `juescobare.com`, expires in a year) and `CLOUDFLARE_ACCOUNT_ID` set. Tests now read expected values from `src/content/` (84 E2E pass locally and with `CI=1`). Skills got the missing Backend and DevOps tabs, and the physics pile keeps its flow height so 20 pills fit on narrow desktops. Added `wrangler.jsonc`, `ci.yml`, `deploy.yml` and `release.yml`; the site URL defaults to `https://juescobare.com`. `pnpm-workspace.yaml` approves the `esbuild` and `workerd` install scripts: pnpm fails a CI install while they are pending.
  - 2026-12-14: SEO pass. JSON-LD graph on every page (`src/seo/schema.ts`: `Person` with `sameAs`, `WebSite`, `ProfilePage` on the home page, `CollectionPage` on the archive, `WebPage` plus `SoftwareSourceCode` or `CreativeWork` and `BreadcrumbList` on case studies). Titles carry the search phrase: `profile.seo` for the home page and a `headline` per project ("Vue Warden: control de acceso para Vue 3 | Juan Escobar"). Each project has its own 1200x630 social card (`public/projects/<slug>/og.jpg`, made by `pnpm assets`). `robots` meta allows large image previews. The sitemap takes `lastmod` from git and lists project screenshots. The About section label is its `h2`.
  - 2026-12-14 (owner, outside the repository): Cloudflare redirects `http` to `https` with a 301 ("Always Use HTTPS"), sends HSTS (6 months, `includeSubDomains`, no preload) and `nosniff`, and has Crawler Hints (IndexNow) on. The domain is verified in Google Search Console (Domain property) and Bing Webmaster Tools (imported from Search Console), both with `https://juescobare.com/sitemap.xml` submitted. GitHub and LinkedIn link to the site, and `vue-warden@0.1.2` on npm has it as `author.url` and in its README. The first pull request preview deployed without changes to the account or token.
- Pending, in order:
  1. Optional: `www.juescobare.com` redirect to the apex (DNS record plus a Redirect Rule in the dashboard) and Email Routing for an address like `hola@juescobare.com` to use in `profile.email`.
  2. Protecting `main` needs GitHub Pro or a public repository: branch protection is not enforced on private repositories on the free plan.
  3. Owner decisions on TicketBoost: retake the screenshots in Spanish (they are in English; needs its GLPI containers), and keep category `lab` or move it to `javascript` (that filter has no featured projects).
  4. Content for search: a real portrait, longer case studies (about 240 words each now), and a "Proyectos publicados" stat (12) that matches the four listed projects. Review Search Console "Rendimiento" from 2026-12-17 to tune titles and copy.
  5. Add the work experience the owner will provide (missing from LinkedIn).
  6. Decide whether to hide the "Ver archivo completo" link: the archive now lists the same four projects as the home page.
  7. Fix the experience year counter under reduced motion: it shows "00" because `showYear` only runs inside the motion branch.
  8. VPS portability (Nginx or Caddy config and a disabled rsync job), then `pnpm release` to close Phase 6.
- Known gaps, by design: the Contact curtain-from-below entrance is not built (the body theme crossfade stands in for it); the About section has no CV link; the portrait and the images of every project except Vue Warden, TicketBoost and Polla mundialista are placeholders (`ProjectVisual`, striped blocks); their screenshots are WebP files in `public/projects/<slug>/` without AVIF or `srcset` variants.
- Things to know:
  - Deployment: Cloudflare Workers static assets (`wrangler.jsonc`, no Worker code). `html_handling: auto-trailing-slash` maps `/proyectos` to `proyectos.html`; `not_found_handling: 404-page` serves `dist/404.html` with a 404 status. Production is only on the custom domain (`workers_dev: false`); pull requests get a `pr-<number>` preview alias on `workers.dev` with an `X-Robots-Tag: noindex` header written to `dist/_headers` by the workflow. Production deploys only after the CI jobs pass on `main` (or on a manual `workflow_dispatch`); a pushed `vX.Y.Z` tag creates a GitHub Release from its `CHANGELOG.md` section. To serve `dist/` locally as production does: `pnpm build` then `pnpm exec wrangler dev`.
  - Installing or updating dependencies while `pnpm dev` runs makes Vite re-optimize and serve stale chunks; E2E then fails almost everywhere because Playwright reuses that server. Restart the dev server.
  - Keep tests free of literal content: import the expected slugs, titles, counts and email from `src/content/`.
  - Adding a project needs a `headline` (short phrase for the search title) and its social card: run `pnpm assets` after adding it; a unit test fails while `public/projects/<slug>/og.jpg` is missing.
  - Set structured data through the `schema` option of `useSeo` with a builder from `src/seo/schema.ts`; only one JSON-LD script per page (key `schema-graph`).
  - The sitemap `lastmod` comes from `git log` of the files behind each page, so the production deploy checks out the full history (`fetch-depth: 0`). Never use the build date: search engines ignore a `lastmod` that changes without the content.
  - A project gets real images through `images` in `src/content/projects.ts` (cover, 680x440 preview and gallery, with Spanish alt text and captions). Without it, the striped placeholders are drawn. Keep image paths as strings pointing to `public/`: `vite.config.ts` loads the content files.
  - A project with an empty `results` array has no "Resultados" section in its case study (currently `lithium-nvim`).
  - The Polla mundialista screenshots (2026-12-07) come from the owner's test polla "Polla 2026" on zeapps.dev, filled with sample predictions while its deadline was briefly reopened (restored to 2026-10-30 09:29). The owner's email and phone are blurred and the invite code is masked; do the same on any retake.
  - The Vue Warden screenshots come from a minimal demo app in `~/projects/vue-warden-demo` (Vite, Vue 3, vue-warden 0.1.1, mocked permissions per role in `src/main.js`). Retake them with Playwright at 1280x680, setting `localStorage.role` to `admin`, `editor` or `viewer`.
  - Effects in `src/effects/` are plain modules that return a destroy function (or an object with `destroy`). Mount them from a `useMotion` setup and call the destroy function in the returned cleanup; guard the async mount with a flag, because the context can be reverted while the chunk is loading.
  - The Skills pile is switched to absolute positioning by the `is-physics` class, and its minimum height is reserved up front in CSS for mouse users. Do not let the height change when physics mounts: it shifts the sections below and breaks scroll-to-section.
  - matter.js attaches a wheel listener that calls `preventDefault`; `skillsPhysics.ts` removes it so Lenis keeps scrolling over the pile.
  - Keep `@unhead/vue` on the same major as the one `vite-ssg` depends on (currently 2.x). A different major creates a second head instance: `useHead` then silently does nothing, in the browser and in the prerendered HTML.
  - Set page metadata with `useSeo({ title, description })` (`src/composables/useSeo.ts`), never with a bare `useHead`, so title, Open Graph and Twitter text stay in sync.
  - When editing an SFC with a script, always run `pnpm build`: a dropped `</style>` or a CSS block placed after it passes lint and type-check but breaks the build or silently skips the styles.
  - Vite prints a notice that the config uses features unsupported by `configLoader: 'native'` (extensionless imports inside `src/content/`). It is cosmetic; set `VITE_CONFIG_NATIVE_IGNORE_WARNING=true` to silence it.
  - Components must stay SSR-safe (`vite-ssg` prerenders): touch `window`/`document` only in `onMounted` or inside `useMotion` setups.
  - Use `useMotion(scopeRef, setup)` for every GSAP animation. It scopes selectors, reverts on unmount and exposes `motion` (reduced-motion off) and `fine` (mouse pointer). Return early when `motion` is false so the static layout is untouched.
  - Page entrance animations must wait for `onPageReady(callback)` (`usePageTransition.ts`): it fires once the loader is gone and the transition curtain is lifting. Create ScrollTriggers inside it with `ctx.add(...)` so they are still reverted on unmount.
  - Page transition: `getViewKey(route)` (`src/router/meta.ts`) decides when it runs; all home sections share the key `home`, so moving between them only scrolls. New non-section routes need `meta.theme` (and `meta.parentSection` to highlight the header link) and must call `usePageTheme(...)`.
  - Reveal content with `opacity`, never `autoAlpha`/`visibility: hidden`: hidden content leaves the accessibility tree and keyboard focus until scrolled. `autoAlpha` is fine only for decorative, `aria-hidden` elements (orb, preview, curtain).
  - Lenis caches the page size: call `lenis.resize()` before scrolling to something after a view change (`scrollToElement` already does).
  - `SplitText`: pass `aria: 'none'` and label the heading yourself (axe rejects `aria-label` on spans and paragraphs). Avoid `autoSplit` when the animation must not restart on resize.
  - In scoped styles, a global selector with a descendant must be wrapped whole: `:global(html.js .hero__title)`. Writing `:global(html.js) .hero__title` compiles to `html.js` alone and hides the page.
  - `lockScroll()`/`unlockScroll()` are counted; always pair them (loader, menu and page transition use them).
  - Section ids in the DOM equal the ids in `SECTIONS`; do not rename one without the other.
  - E2E: run `pnpm exec playwright install chromium` once. Tests set `portfolio:loader-seen` to skip the loader. The axe test runs with reduced motion because the About text is intentionally dimmed until scrolled, and the Vue DevTools overlay is excluded because it only exists in dev.
  - Check visual work with screenshots (`page.screenshot`) at 1200x675 and 390x844 against `docs/design/`; unit and E2E tests alone miss layout bugs.
- Open questions: real content (projects, experience, photos, email) and the domain.
