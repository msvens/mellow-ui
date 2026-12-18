<script lang="ts">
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
		{ name: 'link', swatch: 'bg-link', use: 'Links' }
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

	const store = `import { createTheme } from '@msvens/mellow-ui';

export const theme = createTheme({ default: 'dark' }); // or 'light' or 'system'`;
</script>

<svelte:head>
	<title>Theme · mellow-ui</title>
</svelte:head>

<h1 class="text-2xl font-light tracking-wide">Theme</h1>
<p class="mt-4 text-fg-muted">
	The colours every component uses. Switch palette and dark mode at the top of the page.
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
		<a href="/theme" class="text-link hover:underline">a link</a>.
	</p>
	<span class="mt-4 inline-block rounded bg-accent px-3 py-1.5 text-sm text-on-accent">
		Text on accent
	</span>
</div>

<h2 class="mt-10 text-lg font-medium">Changing colours in an app</h2>
<pre class="mt-4 overflow-x-auto rounded border border-line p-4 text-sm"><code>{css}</code></pre>

<h2 class="mt-10 text-lg font-medium">Light and dark</h2>
<p class="mt-4 text-fg-muted">
	Right now: <span class="text-fg">{theme.current}</span>. This app follows the OS until you choose.
</p>
<pre class="mt-4 overflow-x-auto rounded border border-line p-4 text-sm"><code>{store}</code></pre>
