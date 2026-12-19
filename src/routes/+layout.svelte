<script lang="ts">
	import './layout.css';
	import { onMount, type Snippet } from 'svelte';
	import { Moon, Sun } from 'svelte-hero-icons';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { IconButton, Navbar, preventFieldZoom, Select, Toaster } from '#lib';
	import { theme } from './example-theme.js';

	let { children }: { children: Snippet } = $props();

	const items = [
		{ href: resolve('/theme'), label: 'Theme' },
		{ href: resolve('/components'), label: 'Components' }
	];

	let palette = $state('default');

	// Shown in an iframe on the Navbar page, which also gives it the theme and palette.
	let bare = $derived(page.route.id === '/components/navbar/demo');

	onMount(() => {
		preventFieldZoom();
		if (!bare) return theme.init();
	});

	$effect(() => {
		if (!bare) document.documentElement.dataset.palette = palette;
	});
</script>

{#if bare}
	{@render children()}
{:else}
	<Navbar href={resolve('/')} currentPath={page.url.pathname} {items}>
		{#snippet brand()}<span class="text-sm font-medium">mellow-ui</span>{/snippet}
		{#snippet actions()}
			<Select
				aria-label="Palette"
				options={[
					{ value: 'default', label: 'Default' },
					{ value: 'neutral', label: 'Neutral' }
				]}
				bind:value={palette}
				compact
				class="w-fit"
			/>
			<IconButton
				icon={theme.current === 'dark' ? Sun : Moon}
				title={theme.current === 'dark' ? 'Light mode' : 'Dark mode'}
				onclick={() => theme.toggle()}
			/>
		{/snippet}
	</Navbar>

	<main class="mx-auto max-w-4xl px-6 py-12">
		{@render children()}
	</main>
	<Toaster />
{/if}
