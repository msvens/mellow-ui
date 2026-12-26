<script lang="ts">
	import { Button, Checkbox, PhotoCarousel, Slider, type CarouselVariant } from '#lib';
	import Code from '../../Code.svelte';
	import Opened from '../../Opened.svelte';
	import Select from '../../Select.svelte';
	import { photos } from '../../photos/photos.js';

	const variants = ['flip', 'full'] as const;
	const ratios = ['1', '4 / 5', '3 / 2'] as const;

	let variant = $state<CarouselVariant>('flip');
	let aspectRatio = $state<(typeof ratios)[number]>('1');
	let cardSize = $state(220);
	let limit = $state(false);
	let maxCards = $state(20);
	let count = $state(40);
	let speed = $state(0.4);
	let current = $state<string>();

	let shown = $derived(photos.slice(0, count));

	let code = $derived(`<PhotoCarousel
	{photos}
	empty="No photos"
	variant="${variant}"
	aspectRatio="${aspectRatio}"
	cardSize={${cardSize}}${limit ? `\n	maxCards={${maxCards}}` : ''}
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
	<Select label="aspectRatio" options={ratios} bind:value={aspectRatio} />
	<Slider
		label="cardSize"
		bind:value={cardSize}
		min={80}
		max={320}
		step={10}
		valueText={String}
		class="w-36"
	/>
	<Slider label="photos" bind:value={count} min={1} max={40} valueText={String} class="w-36" />
	<Checkbox label="limit cards" bind:checked={limit} />
	{#if limit}<Slider
			label="maxCards"
			bind:value={maxCards}
			min={3}
			max={30}
			valueText={String}
			class="w-36"
		/>{/if}
	<Slider
		label="speed"
		bind:value={speed}
		min={0}
		max={2}
		step={0.1}
		valueText={String}
		class="w-36"
	/>
</div>
<Opened photos={shown} />
<PhotoCarousel
	photos={shown}
	empty="No photos"
	{variant}
	{aspectRatio}
	{cardSize}
	maxCards={limit ? maxCards : undefined}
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
	<code>cardSize</code> is the height. With narrow cards, <code>full</code> fits more of them in and stays
	as wide. Give it photos in the same shape, or they are cropped.
</p>
<p class="mt-4 text-fg-muted">
	Keep <code>current</code> in the app to return to the same photo later. On phones the cards are
	smaller, which <code>phoneCardSize</code> changes.
</p>
