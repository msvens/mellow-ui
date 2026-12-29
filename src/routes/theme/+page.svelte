<script lang="ts">
	import { resolve } from '$app/paths';
	import { Link } from '#lib';
	import Code from '../Code.svelte';
	import { theme } from '../example-theme.js';

	// Class names are written out in full so Tailwind finds them.
	const colours = [
		{ name: 'surface', swatch: 'bg-surface', use: 'Page background' },
		{ name: 'surface-hover', swatch: 'bg-surface-hover', use: 'Hovered rows and buttons' },
		{ name: 'fg', swatch: 'bg-fg', use: 'Main text' },
		{ name: 'fg-muted', swatch: 'bg-fg-muted', use: 'Secondary text' },
		{ name: 'line', swatch: 'bg-line', use: 'Borders' },
		{ name: 'accent', swatch: 'bg-accent', use: 'Primary buttons, focus' },
		{ name: 'on-accent', swatch: 'bg-on-accent', use: 'Text on accent' },
		{ name: 'link', swatch: 'bg-link', use: 'Links' },
		{ name: 'danger', swatch: 'bg-danger', use: 'Errors and deleting' },
		{ name: 'danger-text', swatch: 'bg-danger-text', use: 'Error text' },
		{ name: 'warning', swatch: 'bg-warning', use: 'Warnings' },
		{ name: 'warning-text', swatch: 'bg-warning-text', use: 'Warning text' },
		{ name: 'success', swatch: 'bg-success', use: 'Success' },
		{ name: 'success-text', swatch: 'bg-success-text', use: 'Success text' }
	];

	const css = `@import 'tailwindcss';
@import '@msvens/mellow-ui/theme.css';

:root {
	--ui-accent: var(--color-neutral-900);
}
:root.dark {
	--ui-surface: var(--color-neutral-950);
	--ui-accent: var(--color-neutral-100);
	--ui-on-accent: var(--color-neutral-900);
}`;

	const shapes = [
		{ name: '--ui-radius-field', use: 'Corners of fields and buttons' },
		{ name: '--ui-radius-button', use: 'Corners of buttons, if not those of fields' },
		{ name: '--ui-radius-box', use: 'Corners of dialogs and menus' },
		{ name: '--ui-radius-card', use: 'Corners of carousel cards' },
		{ name: '--ui-radius-selector', use: 'Corners of checkboxes' },
		{ name: '--ui-radius-icon', use: 'Corners of icon buttons' },
		{ name: '--ui-border-width', use: 'Lines around fields, buttons, dialogs and menus' },
		{ name: '--ui-field-border', use: 'Colour of a field’s line' },
		{ name: '--ui-panel-border', use: 'Colour of a dialog’s or a menu’s line' },
		{ name: '--ui-button-border', use: 'One line colour for every button (unset)' },
		{ name: '--ui-field-bg', use: 'One background for every field (unset)' },
		{ name: '--ui-field-py, --ui-field-px', use: 'Padding in fields: the height of controls' },
		{ name: '--ui-button-px', use: 'Padding at the sides of buttons' },
		{ name: '--ui-shadow-menu', use: 'Shadow of menus and tooltips' },
		{ name: '--ui-shadow-dialog', use: 'Shadow of dialogs and toasts' },
		{ name: '--ui-surface-raised', use: 'Background of dialogs and menus' },
		{ name: '--ui-button-weight, --ui-button-case', use: 'Button text: weight, upper case' },
		{ name: '--ui-button-press', use: 'How far a pressed button moves' },
		{ name: '--ui-font', use: 'The font, for a theme (unset)' },
		{ name: '--ui-font-mono', use: 'The monospace font (font-ui-mono), for a theme (unset)' },
		{ name: '--ui-font-numbers', use: 'Font of right-aligned table cells (unset)' },
		{ name: '--ui-tracking', use: 'Letter spacing of buttons and dialog titles (unset)' },
		{
			name: '--ui-focus-color, --ui-focus-width, --ui-focus-offset',
			use: 'The keyboard focus ring: colour, width, gap'
		},
		{ name: '--ui-duration, --ui-ease', use: 'How long transitions take, and their curve' },
		{ name: '--ui-backdrop, --ui-backdrop-blur', use: 'Behind a dialog and the phone menu' },
		{ name: '--ui-navbar-shadow', use: 'Under the site bar. None by default' },
		{
			name: '--ui-navbar-opacity, --ui-navbar-blur',
			use: 'A translucent site bar: how much of the surface it keeps, and the blur behind it'
		},
		{
			name: '--ui-navbar-fill, --ui-navbar-backdrop',
			use: 'The same for a bar without translucent: solid by default'
		},
		{
			name: '--ui-panel-backdrop',
			use: 'Behind dialogs, menus, lists, toasts and tooltips, e.g. a blur (none)'
		},
		{ name: '--ui-card-bg, --ui-card-backdrop', use: 'A card’s fill and what is behind it (none)' },
		{ name: '--ui-fill', use: 'How much of their colour filled parts keep (100%)' },
		{ name: '--ui-page-bg', use: 'The page background, over the surface (none)' },
		{
			name: '--ui-ease-spring, --ui-duration-spring',
			use: 'Movement and shape, never colours: the same as the rest by default'
		},
		{
			name: '--ui-radius-chosen, --ui-radius-chosen-joined',
			use: 'Corners of a chosen chip, and of a chosen joined segment'
		},
		{
			name: '--ui-button-press-scale, --ui-toggle-knob-off',
			use: 'How much a pressed button shrinks; a Toggle’s knob when off (1)'
		}
	];

	const store = `import { createTheme } from '@msvens/mellow-ui';

export const theme = createTheme({ default: 'dark' }); // or 'light' or 'system'`;
</script>

<svelte:head>
	<title>Theme · mellow-ui</title>
</svelte:head>

<h1 class="text-2xl font-light tracking-wide">Theme</h1>
<p class="mt-4 text-fg-muted">
	The colours every component uses. Switch theme and dark mode at the top of the page.
</p>

<h2 class="mt-10 text-lg font-medium">Colours</h2>
<ul class="mt-4 divide-y divide-line border-y border-line">
	{#each colours as { name, swatch, use } (name)}
		<li class="flex items-center gap-4 px-2 py-3 hover:bg-surface-hover">
			<span class="size-8 shrink-0 rounded border border-line {swatch}"></span>
			<code class="w-36 text-sm">{name}</code>
			<span class="text-sm text-fg-muted">{use}</span>
		</li>
	{/each}
</ul>

<h2 class="mt-10 text-lg font-medium">In use</h2>
<div class="mt-4 rounded border border-line p-4">
	<p>
		Main text, <span class="text-fg-muted">secondary text</span> and
		<Link href={resolve('/theme')}>a link</Link>.
	</p>
	<span class="mt-4 inline-block rounded bg-accent px-3 py-1.5 text-sm text-on-accent">
		Text on accent
	</span>
</div>

<h2 class="mt-10 text-lg font-medium">Changing colours in an app</h2>
<Code code={css} />

<h2 class="mt-10 text-lg font-medium">Shapes, lines and spacing</h2>
<p class="mt-4 text-fg-muted">
	What a <a class="text-link hover:underline" href={resolve('/themes')}>theme</a> changes besides colours.
	Set them like the colours, for the whole app or inside one element.
</p>
<ul class="mt-4 divide-y divide-line border-y border-line">
	{#each shapes as { name, use } (name)}
		<li class="flex flex-wrap items-center gap-x-4 gap-y-1 px-2 py-3">
			<code class="w-72 text-sm">{name}</code>
			<span class="text-sm text-fg-muted">{use}</span>
		</li>
	{/each}
</ul>

<h2 class="mt-10 text-lg font-medium">Light and dark</h2>
<p class="mt-4 text-fg-muted">
	Right now: <span class="text-fg">{theme.current}</span>. This app follows the OS until you choose.
</p>
<Code code={store} />
