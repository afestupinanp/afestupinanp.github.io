# AGENTS.md

Guidance for coding agents working on this repository. This is a personal portfolio and blog site for Andrés Peláez, built with Nuxt 4, Vue 3, Tailwind CSS, `@nuxt/content`, and `@nuxtjs/i18n`. It is statically generated and deployed to Cloudflare Pages.

## Commands

Package manager is **pnpm** (lockfile is committed; do not switch to npm/yarn). Node **>= 24** is required.

| Task                                       | Command                                |
| ------------------------------------------ | -------------------------------------- |
| Dev server                                 | `pnpm dev`                             |
| Production build                           | `pnpm build`                           |
| Static generation (what CI runs)           | `pnpm generate`                        |
| Preview generated output                   | `pnpm preview`                         |
| Regenerate Nuxt types after config changes | `pnpm postinstall` (or `nuxt prepare`) |
| Format (write)                             | `pnpm fmt`                             |
| Format check (CI-safe)                     | `pnpm fmt:check`                       |
| Lint                                       | `pnpm lint`                            |
| Lint and auto-fix                          | `pnpm lint:fix`                        |

Formatting is handled by **oxfmt** and linting by **oxlint** (both in `devDependencies`). Neither has a config file — they run with defaults (2-space indent, double quotes, semicolons, trailing commas, 100-column print width; oxlint's `correctness` category as warnings). Do not add `.oxfmtrc.json` / `.oxlintrc.json` or other formatters/linters unless the task explicitly asks for it.

There is **no test suite**. Before finishing a change, run `pnpm fmt` and `pnpm lint` (both must pass cleanly), then validate with `pnpm generate` (or `pnpm dev` and check the affected pages in a browser). `pnpm fmt` also formats JSON, CSS, and Markdown (including `content/blog/*.md`), so expect it to touch those files too.

## Repository layout

```
app/
  app.vue                 Root component: NuxtLayout > NuxtPage
  error.vue               Custom error page (uses default layout)
  layouts/default.vue     Background, PageHeader, Navbar, slot, PageFooter
  pages/                  File-based routes: index, about, experience, blog/
  components/             Auto-imported Vue components (PascalCase filenames)
  composables/            Auto-imported composables (useTypingAnimation)
  utils/                  Auto-imported helpers (general.ts, schema-org.ts)
  enums/                  Default-exported TS enums (AcademicCategory, SkillType)
  interfaces/             Default-exported TS interfaces (Academic, Experience, ...)
  types/                  Default-exported TS type aliases and component prop types
  classes/                Default-exported TS classes (create when needed)
  info-sources/           Static JSON data rendered by pages/components
content/blog/             Markdown blog posts (English only)
i18n/locales/             en.json and es.json translation files
assets/css/tailwind.css   Tailwind entry + global styles, keyframes, prose styles
public/                   Static assets, favicon, robots.txt, llms.txt
nuxt.config.ts            Modules, i18n config, `@` alias -> ./app
content.config.ts         Zod schema for the `blog` content collection
tailwind.config.ts        `darkMode: 'class'`, `primary` color token
```

## Vue & TypeScript conventions

- Single-file components use `<script setup lang="ts">` first, then `<template>`, then `<style scoped>` only when needed.
- Formatting is enforced by `pnpm fmt` (oxfmt defaults): **2-space indentation**, **double quotes** everywhere (TS, template attributes, CSS, JSON), semicolons, trailing commas, and a 100-column print width. Do not hand-format; run `pnpm fmt` and let the tool decide. Long Tailwind `class` strings are left on one line by the formatter — that is expected.
- Linting is enforced by `pnpm lint` (oxlint defaults: `correctness` rules as warnings, plus unicorn/typescript/oxc plugins). Fix warnings rather than suppressing them; use `// oxlint-disable-next-line <rule>` only when a rule is a genuine false positive.
- Props are declared with type-only `defineProps<{ ... }>()`; use `withDefaults(...)` when defaults are needed (see `Card.vue`, `SectionSeparator.vue`).
- Components, composables, and utils are auto-imported by Nuxt. Some existing files still import them explicitly; either works, but prefer auto-import for new code. Explicit imports are still needed for types, enums, JSON data, and `@/utils/schema-org` helpers.
- **Type separation**: every type definition lives in its own file under `app/` — never declare `interface`, `type`, or `class` inline in a `.vue` file, composable, util, or another type file. One declaration per file, default-exported, filename matching the declaration (`PascalCase.ts`):
  - `app/interfaces/` — `interface` declarations (data shapes such as `Academic`, `Experience`, `SkillInfo`, `SoftSkill`, and component prop interfaces such as `FeaturedProjectInfo`, `SpotifyPlayerProps`).
  - `app/types/` — `type` aliases (e.g. `JsonLdSchema`, `BreadcrumbItem`, `BlogPostingSchemaInput`).
  - `app/classes/` — `class` declarations (currently empty; create files here when a class is needed).
  - `app/enums/` — `enum` declarations (`AcademicCategory`, `SkillType`).
    Import them with `import type X from "@/interfaces/X"` (or `@/types/X`, `@/enums/X`). These folders are not auto-imported, so imports are always explicit. Small inline object types in `defineProps<{ ... }>()` are the one exception — extract them to `app/interfaces/` once they are reused or have more than one field.
- Use `computed`, `ref`, `onMounted`, etc. without importing them in SFCs (Nuxt auto-imports Vue APIs). In plain `.ts` modules (e.g. composables), import from `'vue'` explicitly.
- Prefer `const` arrow functions for helpers in `utils/`; composables are named `useXxx` and return refs/computeds.
- Avoid `any`; when reading locale messages dynamically, cast narrowly (see `PageHeader.vue`).

## Styling conventions

- **Tailwind utilities inline** in templates. Component-specific CSS goes in `<style scoped>`; global styles, keyframes, and `.prose` overrides go in `assets/css/tailwind.css`.
- **Theme tokens**:
  - Primary brand color is the CSS variable `--color-primary` (RGB channels, currently `52 211 153`) so Tailwind alpha modifiers work. Use `text-primary`, `bg-primary/80`, `border-primary/30`, etc. In arbitrary values use `rgb(var(--color-primary) / 0.55)`.
  - Page width is capped by `.page-max-width` (1500px, centered). Pages wrap content in `<main class="... slide-up-animation page-max-width">`.
  - The site is dark-only: `html` gets `class="dark"` and `body` gets `bg-[#1a1c1f] text-white` in `layouts/default.vue`. `dark:` variants exist mainly for `.prose` styles; do not build light-mode UI.
- **Glow / hover language**: primary-colored glow via `hover:text-primary hover:drop-shadow-[0_0_8px_rgb(var(--color-primary)/0.55)] transition-all duration-200` on links/icons, and the `.glow` class for text shadows. Keep new interactive elements consistent with this.
- **Fonts**: body text is `DM Sans` (fallback `Inter`, `system-ui`). Monospace accents use `JetBrains Mono` via scoped classes (`.nav-monospaced`, `.title-monospaced`, `.introductory-text`). Do not introduce new font families without updating the Google Fonts import in `assets/css/tailwind.css`.
- **Icons**: Font Awesome 7 loaded from CDN in `layouts/default.vue`. Use `<i class="fa-solid fa-...">` or `fa-brands fa-...`. Icon-only links must have an `aria-label`.
- **Animations**: reuse existing keyframes/classes (`slide-up-animation`, `slide-left-animation`, `hover-zoom`, `bg-animate-scroll`, `wave-container-*`) before adding new ones.
- **Responsive**: mobile-first Tailwind breakpoints. The navbar uses a custom `min-[825px]:` breakpoint for its desktop layout; keep mobile and desktop nav markup in sync when editing it.
- **Reusable primitives**: `Card` (accepts `hoverable` and `additional-classes`), `SectionSeparator` (title, icon, optional `size` and `glow`), `SkillBadge`/`SoftSkillBadge`, `FeaturedProject`. Prefer extending these over duplicating markup.
- **Badge colors** are semantic class names defined in `tailwind.css`: `badge-red`, `badge-green`, `badge-blue`, `badge-yellow`, `badge-dark`.

## Internationalization

- All UI text lives in `i18n/locales/en.json` and `i18n/locales/es.json`. **Every key added or changed must be updated in both files.**
- Keys are nested by page/section (`navbar.*`, `home.*`, `about.*`, `projects.*`, `blog.*`) and use kebab-case (`experience-skills`, `myself-description`).
- In templates use `$t('key')`; in `<script setup>` use `$t(...)` (available via the i18n transform) or `const { t } = useI18n()` when reactivity matters (see `Navbar.vue`).
- Default locale is `en`; Spanish is `es`. Locale prefixes are handled by `@nuxtjs/i18n`; use `NuxtLinkLocale` for internal navigation so links stay localized.
- Blog posts are **English only** (the blog page shows a warning saying so). Do not translate `content/blog/*.md`.
- Data files in `app/info-sources/` store **i18n keys**, not literal text, for anything translated (academics, experience, featured projects, knowledge cards). Soft skills are the exception: they carry `name-en` / `name-es` fields.

## Content & data

- **Blog posts**: Markdown files in `content/blog/<slug>.md`. Frontmatter is validated by `content.config.ts`: required `title`, `description`; optional `date` (`YYYY-MM-DD` string), `image`, `song` (Spotify track ID). Query with `queryCollection('blog')` (see `pages/blog/index.vue` and `pages/blog/[...slug].vue`).
- **Profile data**: `app/info-sources/*.json` feeds the pages. When adding an entry, add the matching translation keys to both locale files. When updating experience, certifications, or skills, also update `public/llms.txt`, which is a hand-maintained plain-text summary of the same profile.
- **Images**: site assets live in `public/assets/` and are referenced as `/assets/...` in templates. `featured-projects.json` uses `../assets/...` paths because they are resolved relative to the JSON file.
- **Enums**: `AcademicCategory` (`formal`, `course`, `certification`) and `SkillType` (kebab-case values) must stay in sync with the `category`/`type` values in the JSON data and with `SKILL_TYPE_TO_LANGUAGE_KEY` in `app/enums/SkillType.ts`.

## SEO & metadata

- Every page sets `useSeoMeta` with a title in the form `` `Andrés Peláez - ${$t('navbar.<page>')}` `` and a description from the locale files.
- Structured data is added with `useSchema(...)` from `app/utils/schema-org.ts` using the `create*Schema()` builders (`createWebsiteSchema`, `createPersonSchema`, `createProfilePageSchema`, `createBlogSchema`, `createBlogPostingSchema`, `createBreadcrumbSchema`). Subpages include a breadcrumb schema. `BASE_URL` in that file is the canonical site URL.
- The default layout sets `htmlAttrs` (lang/dir from `useLocaleHead`) and the Google site verification meta. Do not remove these.

## Accessibility & links

- External links open in a new tab with `target="_blank" rel="noopener noreferrer"`.
- Icon-only controls need `aria-label` (e.g. social links, menu toggle, language switcher).
- Decorative/duplicated text used for layout reservation is marked `aria-hidden="true"` (see `PageHeader.vue`).

## Git & deployment

- Commit messages use lowercase conventional prefixes without a scope: `feat: ...`, `fix: ...`, `chore: ...` (e.g. `fix: corrected layout shift on language change`).
- Deployment runs from `.github/workflows/deploy.yml` on published GitHub releases (or manual dispatch): `pnpm install --frozen-lockfile` → `pnpm generate` → upload `.output/public` → Cloudflare Pages.
- Do not commit build output (`.output`, `.nuxt`, `.data`, `node_modules` are gitignored).

## Known quirks

- `app/components/Timeline.vue` and `TimelineEvent.vue` are unused and import a non-existent `@/interfaces/TimelineEventInterface`. Leave them alone unless the task is about them (if you do touch them, create the missing interface file under `app/interfaces/`).
- `app/pages/experience.vue` passes a stray `title` attribute to `<Card>`; harmless, but don't copy the pattern.
- `assets/css/tailwind.css` imports `Poppins` in the Google Fonts URL but it is not used; `DM Sans` is the body font.
- `public/llms.txt` and `public/robots.txt` are static files served as-is.
