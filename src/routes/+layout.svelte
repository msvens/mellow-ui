<script lang="ts">
	import './layout.css';
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<main class="mx-auto max-w-3xl px-6 py-12">
	{@render children()}
</main>
