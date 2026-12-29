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
- [x] Themes: Mellow (default), Crisp, Soft and Brutal. Next: try one in an app.

## Step 3: adoption, one PR per app

- [ ] top-athletes (in progress, on 0.8.0)
- [x] mphotos-svelte
- [x] chess
- [ ] cv, where it fits. Its bar is narrower and mostly external links; `Navbar` has a `translucent`
      look like cv's since 0.8.0.

Each PR deletes the local copies and adds to the app's CLAUDE.md: "check `COMPONENTS.md` in mellow-ui
before creating a UI component". Once it is merged, add the app to a "Used by" list in the README here.

## Later

A `Sheet`: a panel on one side, below a fixed `Navbar`, when a second app needs one. top-athletes'
Tune panel is the first: on the right, full width on phones and 26rem from `sm`, closed with ✕ or
Escape. It is not modal: no scrim and no focus trap, as the page behind it changes live while it is
used, and it stays open between pages. Props: `side` ('right' | 'left'), `modal`, a close label, and
a top offset. For the offset, a fixed `Navbar` could set `--ui-navbar-height` on the page.

A calendar and a line chart, when a second app needs them. chess has both, tied to its own data.

A spinner and a progress bar: mphotos builds a spinner in 3 places (`Guests`, `Login`, the account
page) and a progress bar in 3 (`GoogleDrive`, `LocalDrive` twice). One app only so far.

A `Divider`, when an app first needs a line that follows the theme (see the decision in memory: a
component, not a class one-liner).

Left in cv on purpose (no second app): its Markdown editor, admin sidebar, reorder arrows and page
header.

Maybe, if portrait cards in the `flip` carousel feel too small on phones: base the ring's radius on the
card's width instead of its height, and let the app set it (`flipRadius`, 1.2 card widths today for square
cards). It looks fine as it is, so try it with real photos before deciding. Phones differ in width, so
check 360px too.

### Theme values we could add, when an app or a theme needs them

Researched 2026-12-25 against daisyUI 5, Radix Themes, Mantine, shadcn/ui, Chakra UI v3 and Telerik's
design system, so it needn't be done again. We already cover what they share: corners per kind of
element, line width, field padding, shadows by depth, a raised surface, fonts, letter spacing, button
look, colour roles, and (since the themes work) focus ring, motion and backdrop.

- **Heading font** (Mantine `headings`, Material's display type): `--ui-font-heading` for the Dialog
  title, and for apps' own headings. Cheap. Brutal with Space Grotesk headings over a plain body is
  the typical use.
- **Overall scale / density** (Radix `scaling` 90–110%, daisyUI `--size-field` and `--size-selector`):
  makes everything denser or roomier. Touches every size in every component, so costly to do well;
  only if an app asks. `--ui-field-py`/`-px` cover the common case today.
- **Reduced motion**: make `--ui-duration` 0s under `prefers-reduced-motion`. Mantine has it as
  `respectReducedMotion`, off by default. Our moving parts (spin, carousel) already use
  `motion-safe`. Watch the order against a theme's own `--ui-duration`.
- **See-through panels** (Radix `panelBackground: translucent`): done, as the Glass theme.
- **Disabled look**: opacity 50% everywhere today. A `--ui-disabled-opacity` if a theme wants it.
- **Selection and native accent** (`::selection`, `accent-color`): text selection and native controls
  in the theme's accent.
- **Long text** (Radix Themes and Chakra have `Text`, `Heading`, `Code`): a `Prose` wrapper that
  styles rendered Markdown, guides or terms with the theme's roles (text, links, lines, code in
  `font-ui-mono`), in place of Tailwind Typography's `prose`, whose greys ignore the theme. Build when
  an app renders long text. `Heading` pays off once a theme has a heading font; `Code` is a
  convenience over `font-ui-mono`.
- **Icon stroke width**: heroicons at 1.5; a heavier theme (Brutal) might want 2.
- **Texture** (daisyUI `--noise`), **cursor** (Mantine `cursorType`; we already use pointer), **chart
  colours** (shadcn `--chart-1…5`; no charts here), **z-index scale** (our panels use the top layer):
  not worth it unless that changes.

Sources: https://daisyui.com/docs/utilities, https://v5.daisyui.com/docs/themes,
https://www.radix-ui.com/themes/docs/components/theme, https://mantine.dev/theming/theme-object,
https://ui.shadcn.com/docs/theming, https://www.chakra-ui.com/docs/theming/tokens,
https://chakra-ui.com/docs/styling/focus-ring, https://www.telerik.com/design-system/docs/foundation/motion
