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
		{ href: resolve('/themes'), label: 'Themes' },
		{ href: resolve('/components'), label: 'Components' }
	];

	/** Chosen in the bar, remembered, and set before paint by app.html. */
	let uiTheme = $state('mellow');
	let themeRead = $state(false);

	// Shown in an iframe on the Navbar page, which also gives it the theme.
	let bare = $derived(page.route.id === '/components/navbar/demo');

	onMount(() => {
		preventFieldZoom();
		uiTheme = document.documentElement.dataset.uiTheme ?? 'mellow';
		themeRead = true;
		if (!bare) return theme.init();
	});

	$effect(() => {
		if (bare || !themeRead) return;
		const root = document.documentElement;
		if (uiTheme === 'mellow') delete root.dataset.uiTheme;
		else root.dataset.uiTheme = uiTheme;
		try {
			localStorage.setItem('ui-theme', uiTheme);
		} catch {
			// Not remembered.
		}
	});
</script>

{#if bare}
	{@render children()}
{:else}
	<Navbar href={resolve('/')} currentPath={page.url.pathname} {items}>
		{#snippet brand()}<span class="text-sm font-medium">mellow-ui</span>{/snippet}
		{#snippet actions()}
			<Select
				aria-label="Theme"
				options={[
					{ value: 'mellow', label: 'Mellow' },
					{ value: 'crisp', label: 'Crisp' },
					{ value: 'soft', label: 'Soft' },
					{ value: 'brutal', label: 'Brutal' },
					{ value: 'glass', label: 'Glass' },
					{ value: 'expressive', label: 'Expressive' }
				]}
				bind:value={uiTheme}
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
