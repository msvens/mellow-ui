<script lang="ts">
	import type { Photo } from '#lib';

	/** Gives the example photos' links somewhere to go, and says which was followed. */
	let { photos }: { photos: Photo[] } = $props();

	let hash = $state('');
	const read = () => (hash = location.hash.slice(1));
</script>

<svelte:window onhashchange={read} />

<div class="relative">
	{#each photos as photo (photo.id)}
		<span id={photo.id} class="absolute scroll-mt-24"></span>
	{/each}
</div>
<p class="mt-4 text-sm text-fg-muted" aria-live="polite">
	{hash ? `You opened ${hash}.` : 'Click a photo to open it.'}
</p>
