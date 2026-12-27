<script lang="ts">
	import { Card } from '#lib';
	import Code from '../../Code.svelte';

	const code = `<Card>
	<h2 class="font-medium">Contact</h2>
	<p class="mt-1 text-sm text-fg-muted">Who to ask about the tournament.</p>
</Card>`;
	const listCode = `<ul class="grid gap-3 sm:grid-cols-2">
	{#each clubs as club (club.id)}
		<Card as="li" class="p-3 text-sm">{club.name}</Card>
	{/each}
</ul>`;
</script>

<svelte:head><title>Card · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Card</h1>
<p class="mt-4 text-fg-muted">
	A box around a part of the page, with the theme's corners and line. Only that: what is in it is up
	to the page.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 rounded border border-line p-6">
	<Card class="max-w-sm">
		<h3 class="font-medium">Contact</h3>
		<p class="mt-1 text-sm text-fg-muted">Who to ask about the tournament.</p>
	</Card>
</div>
<Code {code} />

<h2 class="mt-10 text-lg font-medium">In a list</h2>
<p class="mt-4 text-fg-muted">
	<code>as</code> makes it another element, here <code>li</code>; <code>class</code> changes the padding.
</p>
<ul class="mt-4 grid gap-3 rounded border border-line p-6 sm:grid-cols-2">
	{#each ['Norra', 'Wasa', 'Rockaden', 'Lund'] as club (club)}
		<Card as="li" class="p-3 text-sm">{club}</Card>
	{/each}
</ul>
<Code code={listCode} />
