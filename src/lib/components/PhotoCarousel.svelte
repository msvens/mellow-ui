<script module lang="ts">
	import type { CarouselProps } from './Carousel.svelte';
	import type { Photo } from './photo.js';

	export interface PhotoCarouselProps extends Omit<
		CarouselProps<Photo, string>,
		'items' | 'getKey' | 'href' | 'card'
	> {
		/** One card each, linking to its `href`. */
		photos: Photo[];
	}
</script>

<script lang="ts">
	import Carousel from './Carousel.svelte';
	import VideoBadge from './VideoBadge.svelte';

	let {
		photos,
		variant = 'flip',
		current = $bindable(),
		labels = { name: 'Photos', start: 'Start rotation', pause: 'Pause rotation' },
		...rest
	}: PhotoCarouselProps = $props();

	/** Card width from which a thumbnail looks soft. In `flip`, cards are never seen straight on. */
	const LARGE = 200;
</script>

<Carousel
	items={photos}
	getKey={(photo) => photo.id}
	href={(photo) => photo.href}
	{variant}
	{labels}
	bind:current
	{...rest}
>
	{#snippet card(photo, width)}
		<img
			src={variant === 'full' && width > LARGE ? (photo.srcLarge ?? photo.src) : photo.src}
			alt={photo.alt}
			draggable="false"
			decoding="async"
			class="h-full w-full bg-surface-hover object-cover"
		/>
		{#if photo.duration !== undefined}<VideoBadge duration={photo.duration} />{/if}
	{/snippet}
</Carousel>
