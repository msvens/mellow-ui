# Changelog

## Unreleased

### Added

- Two themes. **Glass**: everything is see-through, with frosted dialogs, menus, lists, toasts,
  tooltips and bar, and a wash of colour behind the page (or the app's photos). **Expressive**, after
  Material 3 Expressive: springy motion, shapes that change with what is chosen, Material's purple
  and Google Sans Flex.
- Theme values for them, each the same look as before by default:
  - see-through: `--ui-panel-backdrop` (dialogs, menus, lists, popovers, toasts, tooltips, the phone
    menu, pinned table columns), `--ui-card-bg` and `--ui-card-backdrop`, `--ui-fill` (how much of
    their colour filled parts keep), `--ui-page-bg` (a page background that a theme on `<html>`
    paints on `<body>` by itself; `bg-page` for part of a page), and `--ui-navbar-fill` and
    `--ui-navbar-backdrop` (a theme can make a bar without `translucent` glass);
  - motion: `--ui-ease-spring` and `--ui-duration-spring`, for movement and shape only, never colours;
  - shape: `--ui-radius-chosen` (a chosen chip), `--ui-radius-chosen-joined` (a chosen joined
    segment), `--ui-button-press-scale` and `--ui-toggle-knob-off`.

## 0.12.0

### Added

- Theme classes for corners, shadows and fonts, as the colours have: `rounded-box`, `rounded-card`,
  `rounded-field`, `rounded-button`, `rounded-selector`, `rounded-badge`, `rounded-icon`,
  `shadow-menu`, `shadow-dialog`, `bg-surface-raised`, `border-panel`, `font-ui` and `font-ui-mono`.
  Tailwind's own `rounded-lg`, `shadow-lg`, `font-sans` and `font-mono` are unchanged.
- A theme can name a monospace font, `--ui-font-mono` (Crisp: Geist Mono).
- README: the theme classes, and how an app can tie `--font-sans` and `--font-mono` to the theme.

## 0.11.2

### Changed

- The library's own low-priority variant is renamed from `soft:` to `base:`, so it can't be read
  as "only in the Soft theme". Internal: apps never write it, and nothing looks different.

## 0.11.1

### Fixed

- Badge: a text size or weight in `class` now wins, e.g. `class="text-sm"` for larger tags.
- Navbar with `contentClass`: the brand's text lines up with the page's column, not 4px inside it.

## 0.11.0

### Added

- `Badge`: a short label, a status, a count or a tag. `tone` (muted, info, success, warning, error),
  `variant` (tinted, solid, outlined), `label` to read out in place of a count, and `tooltip`, which
  makes it focusable. Corners from a new `--ui-radius-badge`, the icon buttons' by default.
- `ConfirmDialog`: a question before an action. Confirm calls `onconfirm`, waiting while it runs, or
  posts a real form to `action`, with SvelteKit's `enhance` passed in by the app.
- `Card`: a box with the theme's corners, line and padding.
- `hint` and `error` on Select and DatePicker, as on TextField.

### Changed

- Tooltips wrap long text, at most 20rem wide. Short ones stay on one line.

## 0.10.0

### Added

- Navbar links with `external: true`: open in a new tab, and are never the current page, in the bar,
  its dropdowns and the phone menu.
- Navbar `contentClass`: lines the bar's content up with the page's column, e.g. `max-w-4xl px-6`,
  while its background and line stay full width.

### Fixed

- A toast shown in an `$effect`, as after a SvelteKit form action, no longer repeats without end.
- Select and DatePicker go back to their first value when their form is reset, as after
  `use:enhance`. Before, they kept the visitor's choice.

## 0.9.0

### Added

- `Slider`: a number in a range, with `valueText`, end labels, a hint and an `inactive` look. It
  follows the theme, and its thumb is bigger on phones.

### Fixed

- A `fixed` Navbar no longer needs `ResizeObserver`, so app tests in jsdom need no stand-in for it.

## 0.8.0

### Added

- Navbar `position="fixed"`: pinned to the window, so it stays put when the page bounces on macOS and
  iOS. It keeps its own space free below it, so the page needs no spacer.
- Navbar `translucent`: the page shows faintly through the bar, blurred.
- Theme variables for the site bar: `--ui-navbar-shadow` (none by default), and
  `--ui-navbar-opacity` and `--ui-navbar-blur` for a translucent one.

### Changed

- Every prop has a description, which editors show on hover. The example site lists each component's
  props at the end of its page, made from the types and these descriptions.

## 0.7.0

### Added

- Themes: Crisp, Soft and Brutal, besides the default, Mellow. Each changes corners, lines, shadows,
  spacing, font and colours, in light and dark. Import `themes/<name>.css` and set
  `data-ui-theme="<name>"` on `<html>`. Without a theme nothing changes.
- `theme.css` has new variables for corners, line width, field padding, shadows and fonts, which a
  theme or an app can set.
- Theme variables for the keyboard focus ring (`--ui-focus-color`, `-width`, `-offset`), for motion
  (`--ui-duration`, `--ui-ease`, also Tailwind's default for transitions) and for the dialog backdrop
  (`--ui-backdrop`, `--ui-backdrop-blur`). Same values as before by default.

## 0.6.0

### Added

- `SegmentedControl`: an `option` snippet for what an option shows, e.g. an "A" per text size.

### Changed

- `Table`: with rows on screen, `loading` dims them and marks the table busy, for a new list on its
  way. Leave it out for a refresh that should go unnoticed.
- `SearchPicker`: a `·` between a result's name and its detail.

## 0.5.0

### Added

- `Notice`: a message in the page, as a box or a quiet line. `Table` takes `loading` and `error`.
- `Tabs`: a strip of tabs, as buttons or links, that scrolls when it doesn't fit.
- `SegmentedControl`: one choice of a few, joined or as chips.
- `Collapsible`: a row that opens to show more.
- `Popover`: a panel at a button or at any element, that closes on Escape or a click outside.
- `SearchPicker`: a field that searches on Enter or its button, or as the visitor types, then lists
  results to pick from.
- `anchored` and `dismiss` are exported, for an app's own panels. `anchored` takes `align`, and
  `dismiss` takes `also`: elements that count as inside.
- Colours `danger`, `warning` and `success`, each with `on-`, `-hover`, `-text` and `-line`. Button,
  TextField and Toast use them instead of fixed reds and ambers, with the same values as before.
- `Link`: `color="inherit"`, and without `href` a button that looks like a link.
- `IconButton`: `busy` turns the icon.
- `Select`: `title` on an option, and `null` as nothing chosen.
- `Toggle`: `labelPosition="start"`.
- `TextField`: `resize="none"` for a multi-line field.
- `Table`: `hideBelow` on a column, and `getRowKey` gets the row's place in `data`.
- `Navbar`: `aria-label` and `class`.

### Changed

- Fields no longer darken their border on hover. Select and DatePicker shade instead, as buttons do.
- A sortable table header shades on hover, and all of the cell sorts on a click.
- `labels` of Select and DatePicker may leave keys out; those keep their English default.

## 0.4.0

### Added

- `Navbar`: `leadingActions`, buttons before `endItems`. Chess uses it to keep "More" at the far
  right.

## 0.3.0

### Added

- `aspectRatio` on `Carousel` and `PhotoCarousel`, for cards that aren't square. `cardSize` is then the
  height, and `full` fits more narrow cards into a ring of the same width. The `card` snippet also
  gets the height.
- `PhotoGrid` takes its `aspectRatio` as a number too.

### Fixed

- `Carousel` no longer throws an error and stops when the card with keyboard focus disappears, as when
  a phone is turned.

## 0.2.1

### Fixed

- Colours, corners, padding and width in `class` now win over the component's own, without `!`. A
  colour also replaces the component's hover colour. Remove any `!` you no longer need.
- Event handlers on `Button`, `IconButton`, `TextField` and `Select` get their types, so
  `onchange={(value) => …}` no longer needs them written out.

## 0.2.0

### Added

- `Toaster` and `toast`: short messages in the corner, also on top of an open `Dialog`.

## 0.1.0

### Added

- Project scaffold: package build, example app, CI and release script.
- The example app runs on SvelteKit 3. Apps using the package are not affected.
- `theme.css`: colour names with light and dark defaults, overridable per app.
- `createTheme`: light/dark theme with a fixed default or following the OS.
- `Button`, `IconButton`, `Link` and `Tooltip`. `svelte-hero-icons` is a peer dependency.
- `Navbar`: brand, links, dropdowns, buttons and a phone menu.
- `Table`: sorting, paging, pinned columns and clickable rows.
- `PhotoGrid` and `PhotoCarousel`, which take the same photos, and `Carousel` for other content.
- `TextField`, `Checkbox`, `Toggle` and `RadioGroup`, and `preventFieldZoom` for iPhones.
- `Select`: a dropdown with groups, optional search and multiple choice.
- `DatePicker`: a day or a month, with limits and in any language.
- `Dialog`: a window on top of the page, with buttons, a form and a say in closing.
- `Footer`: a row of links.
- Buttons and fields have the same height and corners. `--ui-button-shadow` and
  `--ui-dropdown-shadow` give buttons and dropdowns a shadow.
- The example app is online, and COMPONENTS.md has a code example of each component.
