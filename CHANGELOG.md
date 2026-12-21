# Changelog

## Unreleased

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
