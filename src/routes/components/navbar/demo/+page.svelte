<script lang="ts">
	import { onMount } from 'svelte';
	import { BookOpen, Calendar, Clock, Cog6Tooth, Trophy, User } from 'svelte-hero-icons';
	import { IconButton, Navbar, type NavDisplay } from '#lib';

	const items = [
		{ href: '#today', label: 'Today', icon: Clock, pinned: true },
		{ href: '#calendar', label: 'Calendar', icon: Calendar },
		{ href: '#results', label: 'Results', icon: Trophy }
	];
	const endItems = [
		{
			label: 'More',
			icon: Cog6Tooth,
			items: [{ href: '#guide', label: 'Guide', icon: BookOpen }]
		},
		{ href: 'https://github.com/msvens/mellow-ui', label: 'GitHub', external: true }
	];

	let display = $state<NavDisplay>('text');
	let dense = $state(false);
	let leading = $state(false);
	let position = $state<'sticky' | 'fixed'>('sticky');
	let translucent = $state(false);
	let column = $state(false);
	// The hash stands in for the path, so the links work without leaving the demo.
	let currentPath = $state('#today');

	// The page is prerendered, so the settings in the URL are only known in the browser.
	onMount(() => {
		const settings = new URLSearchParams(location.search);
		display = (settings.get('display') as NavDisplay | null) ?? 'text';
		dense = settings.has('dense');
		leading = settings.has('leading');
		position = settings.get('position') === 'fixed' ? 'fixed' : 'sticky';
		translucent = settings.has('translucent');
		column = settings.has('column');
	});
</script>

<svelte:head><title>Navbar demo · mellow-ui</title></svelte:head>

<svelte:window onhashchange={() => (currentPath = location.hash || '#today')} />

<!-- Targets for the links, at the top so that following one scrolls up like a new page would. -->
{#each ['today', 'calendar', 'results', 'guide'] as id (id)}<span {id} class="absolute top-0"
	></span>{/each}

<Navbar
	href="#today"
	{currentPath}
	{items}
	{endItems}
	{display}
	{dense}
	{position}
	{translucent}
	contentClass={column ? 'max-w-2xl px-6' : undefined}
>
	{#snippet brand()}<span class="text-sm font-medium">my app</span>{/snippet}
	{#snippet leadingActions()}{#if leading}{@render account()}{/if}{/snippet}
	{#snippet actions()}{#if !leading}{@render account()}{/if}{/snippet}
</Navbar>
{#snippet account()}<IconButton icon={User} title="Account" />{/snippet}
<div class={['h-[150vh] p-6 text-fg-muted', column && 'mx-auto max-w-2xl']}>
	<p>Scroll: the bar stays at the top.</p>
	<!-- Something to see through a translucent bar. -->
	<div class="mt-6 flex flex-wrap gap-3">
		{#each ['bg-accent', 'bg-success', 'bg-warning', 'bg-danger'] as colour (colour)}
			<div class={['h-16 w-28 rounded', colour]}></div>
		{/each}
	</div>
</div>
