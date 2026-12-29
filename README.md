# mellow-ui

Svelte 5 + Tailwind 4 UI components for the msvens apps.

**See them all, live: https://msvens.github.io/mellow-ui/**

**Releases:** see [CHANGELOG.md](CHANGELOG.md). Until 1.0, a new minor version can break things. What's
next is in [PLAN.md](PLAN.md).

## Used by

- [mphotos-svelte](https://github.com/msvens/mphotos-svelte), a photo site
- [chess](https://github.com/msvens/chess), a tournament portal for Swedish chess

## What belongs here

- A component moves in when a **second app** needs it, or when we decide it is worth sharing. Until
  then it stays in its app.
- Move it here first, then use it from both apps. Never copy.
- Nothing here knows about an app's stores, routes, translations or API. Apps pass those in as
  props or snippets.

[COMPONENTS.md](COMPONENTS.md) lists what exists, with a code example of each. Check it before building a UI component.

## Using it in an app

Installed from a git tag, not npm:

```bash
pnpm add github:msvens/mellow-ui#v0.12.0 svelte-hero-icons
```

In the app's stylesheet:

```css
@import 'tailwindcss';
@import '@msvens/mellow-ui/theme.css';
```

`theme.css` also tells Tailwind to scan this package, so the app needs no `@source` line. It also defines the
`dark` variant, so remove the app's own.

### Colours

Components use these names, and so can the app (`bg-surface`, `text-fg-muted`, `border-line`):

| Name            | Used for                 | Light       | Dark        |
| --------------- | ------------------------ | ----------- | ----------- |
| `surface`       | Page background          | `white`     | `#121212`   |
| `surface-hover` | Hovered rows and buttons | `gray-100`  | `gray-800`  |
| `fg`            | Main text                | `gray-900`  | `gray-200`  |
| `fg-muted`      | Secondary text           | `gray-600`  | `gray-400`  |
| `line`          | Borders                  | `gray-200`  | `gray-700`  |
| `accent`        | Primary buttons, focus   | `blue-600`  | `blue-600`  |
| `on-accent`     | Text on `accent`         | `white`     | `white`     |
| `link`          | Links                    | `blue-600`  | `blue-400`  |
| `danger`        | Errors and deleting      | `red-600`   | `red-600`   |
| `danger-text`   | Error text               | `red-600`   | `red-400`   |
| `warning`       | Warnings                 | `amber-400` | `amber-400` |
| `warning-text`  | Warning text             | `amber-700` | `amber-400` |
| `success`       | Success                  | `green-600` | `green-600` |
| `success-text`  | Success text             | `green-700` | `green-400` |

To change one, set its `--ui-` variable after the imports. Anything not set keeps its default.
Black and white instead of blue, for primary buttons and the focus ring:

```css
:root {
	--ui-accent: var(--color-neutral-900);
}
:root.dark {
	--ui-accent: var(--color-neutral-100);
	--ui-on-accent: var(--color-neutral-900);
}
```

Links stay blue unless you also set `--ui-link`. The Crisp theme is black and white throughout,
with colour only where it means something.

`accent` and `on-accent` have no separate dark default, so setting them in `:root` changes both modes.
Nor have `danger`, `warning` and `success`, which also come with `on-`, `-hover` and `-line`
(theme.css). Their `-text` has a dark default.

### Form fields

Form fields have 12px text on phones. iPhones zoom into fields under 16px, so call `preventFieldZoom()`
once, in the root layout's `onMount`. People can still pinch to zoom.

To change the size, for the whole app or inside one element:

```css
:root {
	--ui-field-text-phone: 1rem;
}
```

### One component

Colours, corners, padding and width in a component's `class` win over its own, without `!`:

```svelte
<IconButton icon={Heart} title="Like" class="text-red-500 hover:bg-white/20" />
```

A colour also replaces the component's hover colour, so add your own `hover:` as well.

### Themes

Besides the default, Mellow, there are five themes that change corners, lines, shadows, spacing, font
and colours: **Crisp** (black and white, with colour only where it means something), **Soft** (rounded
and warm), **Brutal** (thick lines and hard shadows), **Glass** (everything see-through, with frosted
panels over a wash of colour or your photos) and **Expressive** (springy motion and shapes that change
with what is chosen, after Material 3 Expressive). Compare them at
https://msvens.github.io/mellow-ui/themes.

Import one after `theme.css`, with its font:

```css
@import '@msvens/mellow-ui/themes/crisp.css';
@import '@fontsource-variable/geist'; /* Soft: figtree, Brutal: space-grotesk, Expressive:
                                         google-sans-flex, Glass: none (the system's) */
@import '@fontsource-variable/geist-mono'; /* Crisp's numbers in tables */
```

and name it on `<html>` in `app.html`: `<html lang="en" data-ui-theme="crisp">`. Without the font it
falls back to the system's. Light and dark work as before, and your own `--ui-*` values still win over
the theme's. `data-ui-theme` also works on part of a page, and `mellow` there resets it to the default.

Glass brings its own page background and frosted bar: with the theme on `<html>` and `bg-surface` on
`<body>`, as in the setup above, nothing else is needed. To show it on part of a page, add `bg-page`
there for the background.

### Theme classes

Use these for anything the theme should decide. Tailwind's own `gray-500`, `rounded-lg`, `shadow-lg`,
`font-sans` and `font-mono` stay fixed, the same in every theme: keep them for where that is the point.

| What       | Classes                                                                                                                                                                                                                                                                      |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Colours    | `bg-surface`, `bg-surface-hover`, `bg-surface-raised` (menus, panels), `text-fg`, `text-fg-muted`, `border-line`, `border-panel`, `bg-accent`, `text-on-accent`, `text-link`, and for `danger`, `warning` and `success`: `bg-…`, `text-on-…`, `text-…-text`, `border-…-line` |
| Corners    | `rounded-box`, `rounded-card`, `rounded-field`, `rounded-button`, `rounded-selector`, `rounded-badge`, `rounded-icon`                                                                                                                                                        |
| Shadows    | `shadow-menu`, `shadow-dialog`                                                                                                                                                                                                                                               |
| Fonts      | `font-ui`, `font-ui-mono`                                                                                                                                                                                                                                                    |
| Line width | `border-(length:--ui-border-width)`                                                                                                                                                                                                                                          |

The page's text already takes the theme's font, or the app's `--font-sans` where the theme names
none (Mellow). Crisp also has a monospace font, Geist Mono, for `font-ui-mono`.

```svelte
<div class="rounded-box border border-line bg-surface-raised p-4 shadow-menu">
	<pre class="font-ui-mono text-fg-muted">1–0  ½–½  0–1</pre>
</div>
```

To have Tailwind's own `font-sans` and `font-mono` follow the theme instead, point them at the theme's
fonts in the app's CSS. `inline` makes it work for part of a page in another theme too:

```css
@theme inline {
	--font-sans: var(--ui-font, 'Geist Variable', sans-serif);
	--font-mono: var(--ui-font-mono, 'Geist Mono Variable', monospace);
}
```

That is the app's choice. Its own font goes last, for where a theme names none.

### Shadows

`Select`, `DatePicker` and `Button` are flat. To give them a shadow, in the whole app or inside one
element:

```css
:root {
	--ui-dropdown-shadow: var(--shadow-lg); /* Select and DatePicker */
	--ui-button-shadow: var(--shadow-lg);
}
```

### Light and dark

Create the theme once, in a module:

```ts
// src/lib/stores/theme.ts
import { createTheme } from '@msvens/mellow-ui';

export const theme = createTheme({ default: 'dark' }); // or 'light' or 'system'
```

Start it in the root layout with `onMount(() => theme.init())`. Then use `theme.current`,
`theme.toggle()` and `theme.set('light')`. The visitor's choice is kept in localStorage under `theme`.

To avoid a flash on load, `app.html` must set the same default before first paint. Put this in
`<head>`, above `%sveltekit.head%`:

```html
<script>
	var dark = true; // the default; 'light': false
	try {
		// 'system' only: dark = matchMedia('(prefers-color-scheme: dark)').matches;
		var t = localStorage.getItem('theme');
		if (t === 'light' || t === 'dark') dark = t === 'dark';
	} catch (e) {
		/* storage unavailable: keep the default */
	}
	document.documentElement.classList.toggle('dark', dark);
</script>
```

### Focus, motion and the backdrop

The keyboard focus ring, how fast things change, and what is behind a dialog are theme values too:

```css
:root {
	--ui-focus-color: var(--ui-fg); /* the accent by default */
	--ui-focus-width: 3px;
	--ui-focus-offset: 3px;
	--ui-duration: 0s; /* 150ms by default; 0s turns transitions off */
	--ui-ease: cubic-bezier(0.2, 0, 0, 1);
	--ui-backdrop: rgb(0 0 0 / 0.35);
	--ui-backdrop-blur: 4px;
}
```

`--ui-duration` and `--ui-ease` are also Tailwind's default for every transition without its own
duration, your app's included. `--ui-ease-spring` and `--ui-duration-spring` (the same by default) are
for movement and shape only: a button's squash, a Toggle's knob, a chosen chip's corners. Expressive
makes them a spring that overshoots and settles. Never give a spring to colours: they flicker.

The site bar has three of its own: `--ui-navbar-shadow` (none by default) for a shadow under it, and
`--ui-navbar-opacity` (80%) and `--ui-navbar-blur` (8px) for a `translucent` one. `--ui-navbar-fill`
(100%) and `--ui-navbar-backdrop` (none) do the same for a bar without `translucent`, so a theme can
make every bar glass.

See-through, as in Glass: `--ui-panel-backdrop` is a `backdrop-filter` (e.g. `blur(40px)
saturate(200%)`) behind dialogs, menus, lists, popovers, toasts and tooltips, with a see-through
`--ui-surface-raised`. `--ui-card-bg` and `--ui-card-backdrop` do it for cards, `--ui-fill` (100%) is
how much of their colour filled buttons, badges, chosen options, toasts and tooltips keep, and
`--ui-page-bg` is the page background behind it all.

## Developing

```bash
pnpm install
pnpm dev     # example app on http://localhost:3010
pnpm check   # type check, lint, test, build: run before committing
```

`src/lib/` is the package and `src/routes/` is the example app, which is published to
https://msvens.github.io/mellow-ui/ on every merge to `main`. Links in it need `resolve()` from `$app/paths`,
since it isn't at the root there. To try local changes in an app, run
`pnpm build:package` here and `pnpm link ../mellow-ui` there. Don't commit the link.

Releasing: [RELEASE.md](RELEASE.md).
