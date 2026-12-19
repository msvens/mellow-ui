<script lang="ts">
	import { Icon, Play } from 'svelte-hero-icons';
	import { formatDuration } from './photo.js';

	let { duration }: { duration: number } = $props();
</script>

<!-- Black and white in every theme: it lies on a photo, not on the page. -->
<div
	class="pointer-events-none absolute top-2 right-2 z-10 flex items-center gap-1 rounded bg-black/60 px-1.5 py-0.5 text-xs text-white"
>
	<Icon src={Play} solid class="h-3 w-3" aria-hidden="true" />
	{formatDuration(duration)}
</div>
