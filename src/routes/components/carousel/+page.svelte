<script lang="ts">
	import { Carousel, type CarouselVariant } from '#lib';
	import Code from '../../Code.svelte';
	import Select from '../../Select.svelte';
	import { pages } from '../pages.js';

	const variants = ['full', 'flip'] as const;
	const ratios = ['1', '4 / 5', '3 / 2'] as const;
	let variant = $state<CarouselVariant>('full');
	let aspectRatio = $state<(typeof ratios)[number]>('1');

	let code = $derived(`<Carousel
	items={pages}
	getKey={(page) => page.href}
	href={(page) => page.href}
	empty="No components"
	variant="${variant}"
	aspectRatio="${aspectRatio}"
	cardSize={200}
>
	{#snippet card(page)}
		<div class="flex h-full flex-col justify-center rounded-xl border border-line bg-surface p-5">
			<p class="text-lg font-medium">{page.name}</p>
			<p class="mt-2 text-sm text-fg-muted">{page.use}</p>
		</div>
	{/snippet}
</Carousel>`);
</script>

<svelte:head><title>Carousel · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Carousel</h1>
<p class="mt-4 text-fg-muted">
	The ring from <code>PhotoCarousel</code>, with anything on the cards. They are all the same size,
	so it suits covers and short texts.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4">
	<Select label="variant" options={variants} bind:value={variant} />
	<Select label="aspectRatio" options={ratios} bind:value={aspectRatio} />
</div>
<Carousel
	items={pages}
	getKey={(page) => page.href}
	href={(page) => page.href}
	empty="No components"
	labels={{ name: 'Components', start: 'Start rotation', pause: 'Pause rotation' }}
	{variant}
	{aspectRatio}
	cardSize={200}
	class="mt-4"
>
	{#snippet card(page)}
		<div
			class="flex h-full flex-col justify-center rounded-xl border border-line bg-surface p-5 text-fg"
		>
			<p class="text-lg font-medium">{page.name}</p>
			<p class="mt-2 text-sm text-fg-muted">{page.use}</p>
		</div>
	{/snippet}
</Carousel>
<Code {code} />
<p class="mt-4 text-fg-muted">
	A card's content is drawn on both its sides. Make the whole card a link with <code>href</code>,
	rather than putting links or buttons in it.
</p>
