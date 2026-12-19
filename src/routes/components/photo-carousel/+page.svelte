<script lang="ts">
	import { Button, PhotoCarousel, type CarouselVariant } from '#lib';
	import Code from '../../Code.svelte';
	import Opened from '../../Opened.svelte';
	import Range from '../../Range.svelte';
	import Select from '../../Select.svelte';
	import { photos } from '../../photos/photos.js';

	const variants = ['flip', 'full'] as const;

	let variant = $state<CarouselVariant>('flip');
	let cardSize = $state(220);
	let maxCards = $state(20);
	let speed = $state(0.4);
	let current = $state<string>();

	const shown = photos.slice(0, 40);

	let code = $derived(`<PhotoCarousel
	{photos}
	empty="No photos"
	variant="${variant}"
	cardSize={${cardSize}}
	maxCards={${maxCards}}
	speed={${speed}}
	bind:current
/>`);
</script>

<svelte:head><title>PhotoCarousel · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">PhotoCarousel</h1>
<p class="mt-4 text-fg-muted">
	Photos on a turning ring. Drag or flick it, or use the arrow keys. It takes the same photos as
	<code>PhotoGrid</code>, and stands still for visitors who prefer less motion.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4">
	<Select label="variant" options={variants} bind:value={variant} />
	<Range label="cardSize" bind:value={cardSize} min={80} max={320} step={10} />
	<Range label="maxCards" bind:value={maxCards} min={3} max={30} />
	<Range label="speed" bind:value={speed} min={0} max={2} step={0.1} />
</div>
<Opened photos={shown} />
<PhotoCarousel
	photos={shown}
	empty="No photos"
	{variant}
	{cardSize}
	{maxCards}
	{speed}
	bind:current
	class="mt-4"
/>
<div class="mt-4 flex flex-wrap items-center gap-4 text-sm text-fg-muted">
	<span>In front: <code>{current}</code></span>
	<Button variant="outlined" onclick={() => (current = 'photo-1')}>Go to photo 1</Button>
</div>
<Code {code} />
<p class="mt-4 text-fg-muted">
	Keep <code>current</code> in the app to return to the same photo later. On phones the cards are
	smaller, which <code>phoneCardSize</code> changes.
</p>
