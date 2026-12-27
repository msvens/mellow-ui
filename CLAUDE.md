# Project Context

Shared Svelte 5 + Tailwind 4 component library for the msvens apps. Installed by git tag, not npm.
What's next: PLAN.md. Releases: RELEASE.md.

# Commands

- Gate (run before committing): `pnpm check` # svelte-check + lint + test + build
- Example app: `pnpm dev` (port 3010)
- Package only: `pnpm build:package` (writes `dist/`, runs publint)
- Release: `pnpm release X.Y.Z`

# Rules

- A component belongs here only when a second app needs it, or when we decide it is worth
  sharing.
- Library code never imports `$app/*` or anything app-specific: no stores, routes, translations or
  API calls. Take them as props or snippets.
- No app-specific props on shared components (e.g. a `tune` prop on `Navbar`). Add a snippet slot.
- Inside `src/lib`, use relative imports. The example app imports from `#lib`, as an app would from
  the package.
- Components must render on the server (some apps do): no `window`, `document` or `localStorage`
  outside effects and handlers. The example app is prerendered to catch this.
- Colours, corners, padding, width, text size and weight on the element that gets `class` take the
  `soft:` variant (theme.css), last: `hover:soft:bg-accent`. Otherwise an app's class may lose.
- Corners, line widths, field padding and shadows come from the theme's `--ui-*` variables
  (theme.css), never fixed classes. New components appear on the Themes page of the example app.
- Event handlers must keep their types in an app: add new ones to `src/type-checks/Handlers.svelte`.
- Write Tailwind class names out in full; the scanner can't see composed ones.
- **Never add a `prepare` script**, including SvelteKit's default `svelte-kit sync` (RELEASE.md).
- Don't commit a rebuilt `dist/` in a feature PR. Only the release commit changes it.

# Adding or changing a component

Same PR: the component and its `Foo.svelte.test.ts`, the export in `src/lib/index.ts`, its page in
`src/routes/components/` (and its entry in `pages.ts` there), its row and code example in COMPONENTS.md, and a line
under `## Unreleased` in CHANGELOG.md. Every prop gets a comment: the props reference at the end of
each page is made from them (`src/props/`), and a test fails without one. Types a component takes,
such as `TableColumn`, are listed in `related` there.
