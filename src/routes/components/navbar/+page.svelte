<script lang="ts">
	import { resolve } from '$app/paths';
	import { Checkbox } from '#lib';
	import type { NavDisplay } from '#lib';
	import Code from '../../Code.svelte';
	import Select from '../../Select.svelte';

	const displays = ['text', 'icon', 'both'] as const;
	const widths = { desktop: 900, phone: 375 };

	let display = $state<NavDisplay>('text');
	let dense = $state(false);
	let leading = $state(false);
	let position = $state<'sticky' | 'fixed'>('sticky');
	let translucent = $state(false);
	let column = $state(false);
	let width = $state<keyof typeof widths>('desktop');

	let available = $state(0);
	let scale = $derived(Math.min(1, available / widths[width]));
	let src = $derived(
		`${resolve('/components/navbar/demo')}?display=${display}${dense ? '&dense' : ''}${leading ? '&leading' : ''}${position === 'fixed' ? '&position=fixed' : ''}${translucent ? '&translucent' : ''}${column ? '&column' : ''}`
	);

	let code = $derived(`<Navbar
	currentPath={page.url.pathname}
	items={[
		{ href: '/today', label: 'Today', icon: Clock, pinned: true },
		{ href: '/calendar', label: 'Calendar', icon: Calendar },
		{ href: '/results', label: 'Results', icon: Trophy }
	]}
	endItems={[
		{
			label: 'More',
			icon: Cog6Tooth,
			items: [{ href: '/guide', label: 'Guide', icon: BookOpen }]
		},
		{ href: 'https://github.com/msvens/mellow-ui', label: 'GitHub', external: true }
	]}
	display="${display}"${dense ? '\n	dense' : ''}${position === 'fixed' ? '\n	position="fixed"' : ''}${translucent ? '\n	translucent' : ''}${column ? '\n	contentClass="max-w-2xl px-6"' : ''}
>
	{#snippet brand()}my app{/snippet}
	{#snippet ${leading ? 'leadingActions' : 'actions'}()}<IconButton icon={User} title="Account" />{/snippet}
</Navbar>`);

	/** Keep the demo in this page's theme, light or dark. */
	function mirrorTheme(frame: HTMLIFrameElement) {
		const copy = () => {
			const target = frame.contentDocument?.documentElement;
			if (!target) return;
			target.className = document.documentElement.className;
			const uiTheme = document.documentElement.dataset.uiTheme;
			if (uiTheme) target.dataset.uiTheme = uiTheme;
			else delete target.dataset.uiTheme;
		};
		const observer = new MutationObserver(copy);
		observer.observe(document.documentElement, {
			attributeFilter: ['class', 'data-ui-theme']
		});
		frame.addEventListener('load', copy);
		return () => {
			observer.disconnect();
			frame.removeEventListener('load', copy);
		};
	}
</script>

<svelte:head><title>Navbar · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Navbar</h1>
<p class="mt-4 text-fg-muted">
	The site bar. It stays at the top while the page scrolls and takes up its own space. On phones,
	links move into a menu, except those with <code>pinned</code>.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4">
	<Select label="width" options={['desktop', 'phone']} bind:value={width} />
	<Select label="display" options={displays} bind:value={display} />
	<Checkbox label="dense" bind:checked={dense} />
	<Checkbox label="leadingActions" bind:checked={leading} />
	<Select label="position" options={['sticky', 'fixed']} bind:value={position} />
	<Checkbox label="translucent" bind:checked={translucent} />
	<Checkbox label="contentClass" bind:checked={column} />
</div>
<div
	bind:clientWidth={available}
	class="mt-4 overflow-hidden rounded border border-line"
	style:height="{320 * scale}px"
>
	<iframe
		{@attach mirrorTheme}
		{src}
		title="Navbar demo"
		class={['h-80 origin-top-left', width === 'phone' && 'border-r border-line']}
		style:width="{widths[width]}px"
		style:transform="scale({scale})"
	></iframe>
</div>
<Code {code} />

<h2 class="mt-10 text-lg font-medium">Good to know</h2>
<ul class="mt-4 list-disc space-y-2 pl-5 text-fg-muted">
	<li>
		<code>aria-label</code> names the bar, e.g. "Main", and <code>class</code> goes on it. Its colours
		and padding give way to yours.
	</li>
	<li>
		The size of the buttons in <code>actions</code> is yours. For bigger ones on phones:
		<code>&lt;IconButton size="small" class="max-md:size-10" …/&gt;</code>.
	</li>
	<li>
		<code>currentPath</code> marks the link to the current page, and to the section a page is in.
	</li>
	<li>
		An item with its own <code>items</code> is a dropdown. On phones its links are listed in the menu.
	</li>
	<li>
		<code>brand</code> and <code>actions</code> are snippets, so they can hold anything. Set
		<code>brandLabel</code> if the brand is only an image.
	</li>
	<li>
		On macOS and iOS the page bounces when scrolled past its end, and a <code>sticky</code> bar
		bounces with it. A <code>fixed</code> one stays put, and keeps its own space free below it.
	</li>
	<li>
		An item with <code>external</code> opens another site in a new tab, and is never marked as the current
		page.
	</li>
	<li>
		<code>contentClass</code> lines the bar's content up with the page's column, e.g.
		<code>max-w-4xl px-6</code>, while its background and line stay full width.
	</li>
	<li>
		A shadow under the bar comes from the theme: set <code>--ui-navbar-shadow</code>, e.g. to
		<code>0 1px 2px rgb(0 0 0 / 0.05)</code>. It has none by default.
	</li>
</ul>
