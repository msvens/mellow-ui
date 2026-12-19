<script lang="ts">
	import './layout.css';
	import { onMount, type Snippet } from 'svelte';
	import { Moon, Sun } from 'svelte-hero-icons';
	import { page } from '$app/state';
	import { IconButton, Navbar, preventFieldZoom } from '#lib';
	import { theme } from './example-theme.js';

	let { children }: { children: Snippet } = $props();

	const items = [
		{ href: '/theme', label: 'Theme' },
		{ href: '/components', label: 'Components' }
	];

	let palette = $state('default');

	// Shown in an iframe on the Navbar page, which also gives it the theme and palette.
	let bare = $derived(page.url.pathname === '/components/navbar/demo');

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
	<Navbar currentPath={page.url.pathname} {items}>
		{#snippet brand()}<span class="text-sm font-medium">mellow-ui</span>{/snippet}
		{#snippet actions()}
			<select
				bind:value={palette}
				aria-label="Palette"
				class="rounded border border-line bg-surface px-2 py-1 text-sm text-fg"
			>
				<option value="default">Default</option>
				<option value="neutral">Neutral</option>
			</select>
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
{/if}
