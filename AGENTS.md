# meu-portfolio — Agent Instructions

<!-- Source of truth for all CLI agents. CLAUDE.md and .cursorrules are symlinks
     (or synced copies on Windows) to this file. Keep them in sync. -->

## Project Overview & Tech Stack

- Personal portfolio of Pedro Sousa (Backend Developer, Portugal): bilingual (pt/en), "Sinal" design (live signal + metal), shipped as a static site.
- Runtime: Node 20 (CI) · Package manager: npm (lockfile: package-lock.json)
- Framework: Next.js 14.2 (App Router, `output: 'export'` in production) · React 18.3 · TypeScript 5.4 (strict) · Tailwind CSS 3.4 · next-intl 3.11 · next-themes · lucide-react · lenis (smooth scroll)
- Database: none · Auth: none · No backend: contact form is a demo; sound player uses the YouTube IFrame API (needs external connection).
- Env: no tracked env files. `NEXT_PUBLIC_BASE_PATH` / `NEXT_PUBLIC_SITE_URL` are read in `next.config.js` and set by CI (Pages subpath). Local dev needs no env.

## Exact Commands (verified)

```sh
# install (frozen lockfile — use this in worktrees)
npm ci

# dev server → http://localhost:3000/pt/
npm run dev

# build (static export → out/)
npm run build

# lint
npm run lint

# typecheck
npm run typecheck

# no test suite exists in this repo
```

## Architecture & Code Conventions

- Folder map:
  - `src/app/` — App Router. Root `layout.tsx`/`page.tsx` pass through; all real routes live in `src/app/[locale]/` (page, certifications, contact, dev-logs, dev-logs/[slug], journey, playlist, projects), with the localized `<html>` in `src/app/[locale]/layout.tsx` and `globals.css` beside them. `src/app/icon.svg` is the favicon.
  - `src/i18n.ts` — next-intl request config: locales `pt`/`en`, default `pt`, messages loaded from `src/messages/{locale}.json`.
  - `src/lib/data.ts` — ALL portfolio content (profile, socials, projects, certifications, journey, dev logs, playlist). Text fields are `{ pt, en }` objects (`Loc`), rendered with `pick(loc, locale)`. `utils.ts` — `cn()` (clsx + tailwind-merge) and `stripBasePath()`. `soundEngine.ts` — player engine and shared now-playing state. `signal.ts` — the site's single requestAnimationFrame loop (`onFrame`, `useVisibleFrame`). `monument.ts` — glyph widths for viewport-scale words. `stack.ts` — tag counts.
  - `src/components/` — `blueprint/` page primitives (PageShell, PageHeader, SectionTitle, Pill, Reveal, LocalClock), `layout/` (Header with full-screen menu, Footer, BandCarousel, BandLogo), `sections/` (Hero, Now, Features, ProjectExplorer + Spectrum, Ledger, Journey, Certifications, DevLogs, Offers, Contact), `signal/` (SignalText, SignalCanvas, SignalMark, SmoothScroll, Cursor), `systems/` (one drawing per `SystemSpec` kind: FieldPicture, RingsPicture, FlowPicture), `sound/` (SoundDock, Meter), `providers/`.
  - `public/logos/` — band logos · `docs/screenshots/` — README images.
  - Path alias: `@/*` → `./src/*` (see `tsconfig.json`).
- Naming: components in PascalCase files with PascalCase exports; lib exports camelCase; user-facing text always `Loc = { pt, en }`.
- State: no global store — local component state plus `next-themes` for the theme; locale comes from the URL segment.
- Styling: Tailwind utilities combined with `cn()`; no CSS modules.
- Typing: strict mode ON — no `any`, no silent casts; types live with the module that owns them (`Project`, `ProjectStatus` in `data.ts`).
- Clean architecture: clear boundaries — `app/` routing, `components/` presentation, `lib/` data and engine; no shortcuts that pollute the structure to "make it pass".
- Deploy: static export; `basePath`/`assetPrefix` come from `NEXT_PUBLIC_BASE_PATH` (GitHub Pages `/projeto-meu-portfolio`, GitLab Pages `/pessoal/projeto-meu-portfolio`). CI: `.gitlab-ci.yml` (build + Pages on default branch) and `.github/workflows/deploy.yml` (GitHub Pages on push to `main`).

## Autonomous Execution Rules (CRITICAL)

1. **Plan First:** any task touching >2 files gets a step-by-step plan in `.agent/PLAN.md` before code is modified.
2. **Atomic Changes:** small, modular, focused edits. Targeted diffs over whole file rewrites.
3. **Zero-Trust Verification Loop:** after every code change run `npm run typecheck`, `npm run lint` and `npm run build` (there is no test suite). Fix all errors before finishing. Never declare a task "done" without passing verification.
4. **Context Hygiene:** before ending a session, update `.agent/STATE.md` with completed work, architectural decisions and pending steps.
5. **Safety Guardrails:** never commit secrets; never put real credentials in tracked `.env*` files; never run destructive commands (`rm -rf`, `git reset --hard`, `git push --force`, `DROP TABLE`) without explicit owner approval. Never kill processes by image name — find the concrete PID by port (`netstat -ano | findstr :<port>`) and kill only that PID.

## Worktree Setup

New worktree: run `bash scripts/worktree-setup.sh` (copies env files from the main worktree when present, installs deps with `npm ci` — frozen lockfile). Idempotent: safe to re-run.

## Project-Specific Notes

- Remotes: `origin` = GitLab (`gitlab.com/pedrosousa-dev13/pessoal/projeto-meu-portfolio`), `github` = GitHub (`github.com/PedroSousa-dev13/projeto-meu-portfolio`). Default branch: `main`.
- Production build must stay statically exportable — no server-only features in routes.
- Content changes: add text to BOTH `src/messages/pt.json` and `src/messages/en.json`, and both `pt`/`en` variants in `src/lib/data.ts`.
- Pre-existing lint warnings for `<img>` in `BandLogo.tsx` are intentional: images are unoptimized on purpose (static export).
- Motion: subscribe to `onFrame`/`useVisibleFrame`, never start another rAF loop. Everything animated must have a complete still state under `prefers-reduced-motion`.
- Red (`peak`) is a state colour: live, or above the peak line. Do not use it as decoration.
- A project's `highlights` and `system` may only state what its own description says.
- Section numbers come from the order of `sections` in `data.ts`; never type them by hand.
