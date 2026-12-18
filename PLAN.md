# Plan

## Step 1: scaffold (done)

Package build, example app, docs, CI and release script.

## Step 2: first components (v0.1.0)

- [x] Colour names in `theme.css` that each app can override. The defaults are chess's and mphotos's
      look; cv and top-athletes override them with `neutral`. cv's own `--color-accent` (green) must be
      renamed when it adopts this.
- [x] `createTheme` with a configurable default: dark (chess), light (cv), follow the OS (mphotos,
      top-athletes). Each app's pre-paint script in `app.html` must use the same default.
- [x] `Button`, `IconButton`, `Link`, `Tooltip`.
- [ ] `Navbar`, from chess's. Needs snippet slots (top-athletes's Tune button), `dense`, sticky or
      fixed, and menu labels as props. Takes the current path as a prop, not from `$app/state`. The
      closed mobile menu must be `inert`.
- [ ] Example app: a page per component with variants, live settings and a code snippet, plus a
      switcher for light/dark and for each app's colours.
- [ ] CI on tags: install the committed package in a tiny app, build it, and check that a class used
      only by a component ends up in the CSS.

## Step 3: adoption, one PR per app

- [ ] top-athletes
- [ ] mphotos-svelte
- [ ] chess
- [ ] cv, where it fits

Each PR deletes the local copies and adds to the app's CLAUDE.md: "check `COMPONENTS.md` in mellow-ui
before creating a UI component". Once it is merged, add the app to a "Used by" list in the README here.

## Later

`Toggle`, `TextField`, `Dialog`, `Table` and `clickOutside`. mphotos's `PhotoGrid` stays there until
another app needs it.
