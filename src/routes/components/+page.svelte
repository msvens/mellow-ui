<script lang="ts">
	import { resolve } from '$app/paths';
	import { Link } from '#lib';
	import { version } from '../../../package.json';
	import Code from '../Code.svelte';
	import { pages } from './pages.js';

	const repo = 'https://github.com/msvens/mellow-ui';
	const install = `pnpm add github:msvens/mellow-ui#v${version} svelte-hero-icons`;
	const css = `@import 'tailwindcss';
@import '@msvens/mellow-ui/theme.css';`;
	// Split, or it would end this script.
	const use = `<script lang="ts">
	import { Button } from '@msvens/mellow-ui';
</${'script'}>

<Button onclick={save}>Save</Button>`;
</script>

<svelte:head><title>Components · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Overview</h1>
<p class="mt-4 text-fg-muted">
	Svelte 5 and Tailwind 4 components for the msvens apps: {pages.length} of them, from buttons and fields
	to tables and carousels. They work with server rendering or in the browser alone, with the keyboard
	and screen readers, and in light and dark mode.
</p>

<h2 class="mt-10 text-lg font-medium">Install</h2>
<p class="mt-4">From a git tag, not npm:</p>
<Code code={install} />
<p class="mt-4">In the app's stylesheet:</p>
<Code code={css} />
<p class="mt-4">
	<code>theme.css</code> also tells Tailwind to look in the package for classes, and defines the
	<code>dark</code> variant. Then import what you need:
</p>
<Code code={use} />

<h2 class="mt-10 text-lg font-medium">Colours and themes</h2>
<p class="mt-4">
	Components take their colours, corners and lines from <code>--ui-*</code> values that an app can
	set. The <Link href={resolve('/theme')}>Theme</Link> page lists them, and
	<Link href={resolve('/themes')}>Themes</Link> shows the four ready-made looks side by side.
</p>

<h2 class="mt-10 text-lg font-medium">On each page</h2>
<ul class="mt-4 list-disc space-y-2 pl-5">
	<li>
		<strong class="font-medium">Try it</strong>: the component with its settings, and the code for
		them.
	</li>
	<li>Examples of what it is often used for.</li>
	<li>
		<strong class="font-medium">Props</strong> at the end: every prop, its type and default, and what
		it does.
	</li>
</ul>
<p class="mt-4">
	Start with <Link href={pages[0].href}>{pages[0].name}</Link>, or pick one from the menu.
	<Link href="{repo}/blob/main/COMPONENTS.md">COMPONENTS.md</Link> has a code example of each, and the
	<Link href="{repo}/blob/main/CHANGELOG.md">changelog</Link> what is new.
</p>
