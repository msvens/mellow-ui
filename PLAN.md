# Plan

## Step 1: scaffold (done)

Package build, example app, docs, CI and release script.

## Step 2: first components (v0.1.0, done)

- [x] Colour names in `theme.css` that each app can override. The defaults are chess's and mphotos's
      look; cv and top-athletes override them with `neutral`. cv's own `--color-accent` (green) must be
      renamed when it adopts this.
- [x] `createTheme` with a configurable default: dark (chess), light (cv), follow the OS (mphotos,
      top-athletes). Each app's pre-paint script in `app.html` must use the same default.
- [x] `Button`, `IconButton`, `Link`, `Tooltip`.
- [x] `Navbar`. Always sticky, so chess and top-athletes drop their spacers. Chess keeps "More" to the
      right of the theme and language buttons, with `leadingActions`.
- [x] Example app: a page per component with variants, live settings and a code snippet, plus a
      switcher for light/dark and for the palette.
- [x] `Table`, from chess's and top-athletes's. Row height is set in CSS and no longer follows the row
      count, loading and errors are left to the app, and phones get 12px text unless the table asks
      for `phoneDensity="micro"`, which both apps need to keep today's look.
- [x] `PhotoGrid` and `PhotoCarousel`, from mphotos's. Both take the same `Photo` type. The ring itself
      is `Carousel`, which takes any content. The app now remembers the carousel's position, with
      `bind:current`.
- [x] `TextField`, `Checkbox`, `Toggle` and `RadioGroup`. Text is 12px on phones, as in chess. Apps call
      `preventFieldZoom()` so that iPhones don't zoom in, and chess drops its own script for that.
- [x] `Select`, one dropdown for chess's two and mphotos's two. chess's always-open list (`vertical`, for
      sidebars) is not part of it. To keep its shadow, chess sets `--ui-dropdown-shadow`.
- [x] `DatePicker`, from chess's, with keyboard support, limits and an optional clear button.
- [x] `Dialog`, as in mphotos but with the browser's own `<dialog>`. Apps pass their own buttons.
- [x] `Footer`, as in chess, mphotos and top-athletes.
- [x] The example app on GitHub Pages, published on every merge to `main`.
- [x] CI, on pull requests and tags: install the package in a small new app that shows every example
      in COMPONENTS.md, type check and build it, and check that the components' styles are in the CSS.

After v0.1.0:

- [x] `Toaster`, from mphotos's. cv has a simpler copy in its admin pages.

## Step 3: adoption, one PR per app

- [ ] top-athletes
- [x] mphotos-svelte
- [ ] chess
- [ ] cv, where it fits. Not `Navbar`: its bar is see-through, narrower and mostly external links.

Each PR deletes the local copies and adds to the app's CLAUDE.md: "check `COMPONENTS.md` in mellow-ui
before creating a UI component". Once it is merged, add the app to a "Used by" list in the README here.

## Later

A calendar and a line chart, when a second app needs them. chess has both, tied to its own data.

A props reference for each component, generated from the `…Props` types and their comments (so it
can't drift), shown as a table on each page of the example site. After 0.5.0.
