# mellow-ui

Shared Svelte 5 + Tailwind 4 components for [chess](https://github.com/msvens/chess),
[cv](https://github.com/msvens/cv), mphotos-svelte and
[top-athletes](https://github.com/msvens/top-athletes).

**Status:** scaffold only, no components and no release yet. See [PLAN.md](PLAN.md).

## What belongs here

- A component moves in when a **second app** needs it. Until then it stays in its app.
- Move it here first, then use it from both apps. Never copy.
- Nothing here knows about an app's stores, routes, translations or API. Apps pass those in as
  props or snippets.

[COMPONENTS.md](COMPONENTS.md) lists what exists. Check it before building a UI component.

## Using it in an app

Installed from a git tag, not npm (from the first release, `v0.1.0`):

```bash
pnpm add github:msvens/mellow-ui#v0.1.0
```

In the app's stylesheet:

```css
@import 'tailwindcss';
@import '@msvens/mellow-ui/theme.css';
```

`theme.css` also tells Tailwind to scan this package, so the app needs no `@source` line.

## Developing

```bash
pnpm install
pnpm dev     # example app on http://localhost:3010
pnpm check   # type check, lint, test, build: run before committing
```

`src/lib/` is the package and `src/routes/` is the example app. To try local changes in an app, run
`pnpm build:package` here and `pnpm link ../mellow-ui` there. Don't commit the link.

Releasing: [RELEASE.md](RELEASE.md).
