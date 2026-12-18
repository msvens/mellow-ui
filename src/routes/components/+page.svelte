<script lang="ts">
	import { Link } from '#lib';
	import { pages } from './pages.js';
</script>

<svelte:head><title>Components · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Components</h1>
<ul class="mt-6 divide-y divide-line border-y border-line">
	{#each pages as { href, name, use } (href)}
		<li class="flex flex-wrap gap-x-4 py-3">
			<Link {href} class="w-32">{name}</Link>
			<span class="text-fg-muted">{use}</span>
		</li>
	{/each}
</ul>
