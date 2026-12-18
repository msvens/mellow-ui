<script lang="ts">
	import './layout.css';
	import { onMount, type Snippet } from 'svelte';
	import { theme } from './example-theme.js';

	let { children }: { children: Snippet } = $props();

	let palette = $state('default');

	onMount(() => theme.init());

	$effect(() => {
		document.documentElement.dataset.palette = palette;
	});
</script>

<header class="border-b border-line">
	<div class="mx-auto flex max-w-3xl flex-wrap items-center gap-x-6 gap-y-2 px-6 py-3 text-sm">
		<a href="/" class="font-medium">mellow-ui</a>
		<nav class="flex gap-4">
			<a href="/theme" class="text-fg-muted hover:text-fg">Theme</a>
		</nav>
		<label class="ml-auto flex items-center gap-2 text-fg-muted">
			Palette
			<select bind:value={palette} class="rounded border border-line bg-surface px-2 py-1 text-fg">
				<option value="default">Default</option>
				<option value="neutral">Neutral</option>
			</select>
		</label>
		<button
			type="button"
			aria-pressed={theme.current === 'dark'}
			onclick={() => theme.toggle()}
			class="cursor-pointer rounded border border-line px-2 py-1 hover:bg-surface-hover"
		>
			Dark mode
		</button>
	</div>
</header>

<main class="mx-auto max-w-3xl px-6 py-12">
	{@render children()}
</main>
