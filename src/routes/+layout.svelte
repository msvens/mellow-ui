<script lang="ts">
	import './layout.css';
	import { onMount, type Snippet } from 'svelte';
	import { page } from '$app/state';
	import { Moon, Sun } from 'svelte-hero-icons';
	import { IconButton, Link } from '#lib';
	import { theme } from './example-theme.js';

	let { children }: { children: Snippet } = $props();

	const tabs = [
		{ href: '/theme', name: 'Theme' },
		{ href: '/components', name: 'Components' }
	];

	let palette = $state('default');

	onMount(() => theme.init());

	$effect(() => {
		document.documentElement.dataset.palette = palette;
	});
</script>

<header class="border-b border-line">
	<div class="mx-auto flex max-w-4xl flex-wrap items-center gap-x-6 gap-y-2 px-6 py-3 text-sm">
		<a href="/" class="font-medium">mellow-ui</a>
		<nav class="flex flex-wrap gap-4">
			{#each tabs as { href, name } (href)}
				{@const active = page.url.pathname.startsWith(href)}
				<Link
					{href}
					color={active ? 'fg' : 'muted'}
					underline="never"
					aria-current={active ? (page.url.pathname === href ? 'page' : 'true') : undefined}
				>
					{name}
				</Link>
			{/each}
		</nav>
		<label class="ml-auto flex items-center gap-2 text-fg-muted">
			Palette
			<select bind:value={palette} class="rounded border border-line bg-surface px-2 py-1 text-fg">
				<option value="default">Default</option>
				<option value="neutral">Neutral</option>
			</select>
		</label>
		<IconButton
			icon={theme.current === 'dark' ? Sun : Moon}
			title={theme.current === 'dark' ? 'Light mode' : 'Dark mode'}
			onclick={() => theme.toggle()}
			size="small"
		/>
	</div>
</header>

<main class="mx-auto max-w-4xl px-6 py-12">
	{@render children()}
</main>
