<script lang="ts">
	import { Heart } from 'svelte-hero-icons';
	import { SvelteSet } from 'svelte/reactivity';
	import { Checkbox, Collapsible, IconButton, PhotoGrid, Slider, type Photo } from '#lib';
	import Code from '../../Code.svelte';
	import Opened from '../../Opened.svelte';
	import Select from '../../Select.svelte';
	import { photos } from '../../photos/photos.js';

	const ratios = ['1', '3 / 2', '2 / 3'] as const;

	let columns = $state(3);
	let phoneColumns = $state(2);
	let gap = $state(4);
	let aspectRatio = $state<(typeof ratios)[number]>('1');
	let dim = $state(false);
	let buttons = $state(false);
	let empty = $state(false);
	const liked = new SvelteSet<string>();

	const few = photos.slice(0, 9);
	const many = photos.slice(9);
	let loaded = $state(0);

	function toggle(photo: Photo) {
		if (!liked.delete(photo.id)) liked.add(photo.id);
	}

	/** Counts images as the browser gets to them. `load` doesn't bubble, so it is captured. */
	function countLoaded(node: HTMLElement) {
		const count = () => {
			loaded = [...node.querySelectorAll('img')].filter((i) => i.complete && i.naturalWidth).length;
		};
		count();
		node.addEventListener('load', count, true);
		return () => node.removeEventListener('load', count, true);
	}

	let code = $derived(`<PhotoGrid
	{photos}
	empty="No photos"
	columns={${columns}}
	phoneColumns={${phoneColumns}}
	gap={${gap}}
	aspectRatio="${aspectRatio}"${dim ? '\n	isDimmed={(photo) => photo.duration !== undefined}' : ''}${buttons ? '\n	overlay={likeButton} // a snippet, given the photo' : ''}
/>`);
</script>

{#snippet likeButton(photo: Photo)}
	<IconButton
		icon={Heart}
		title={liked.has(photo.id) ? 'Unlike' : 'Like'}
		aria-pressed={liked.has(photo.id)}
		size="small"
		background={liked.has(photo.id) ? '#dc2626' : 'transparent'}
		onclick={() => toggle(photo)}
	/>
{/snippet}

<svelte:head><title>PhotoGrid · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">PhotoGrid</h1>
<p class="mt-4 text-fg-muted">
	Thumbnails that link to their photo, cropped to the same shape. Videos show their length.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4">
	<Slider label="columns" bind:value={columns} min={1} max={6} valueText={String} class="w-36" />
	<Slider
		label="phoneColumns"
		bind:value={phoneColumns}
		min={1}
		max={4}
		valueText={String}
		class="w-36"
	/>
	<Slider label="gap" bind:value={gap} min={0} max={24} valueText={String} class="w-36" />
	<Select label="aspectRatio" options={ratios} bind:value={aspectRatio} />
	<Checkbox label="dim videos" bind:checked={dim} />
	<Checkbox label="buttons" bind:checked={buttons} />
	<Checkbox label="no photos" bind:checked={empty} />
</div>
<Opened {photos} />
<PhotoGrid
	photos={empty ? [] : few}
	empty="No photos"
	{columns}
	{phoneColumns}
	{gap}
	{aspectRatio}
	isDimmed={dim ? (photo) => photo.duration !== undefined : undefined}
	overlay={buttons ? likeButton : undefined}
	class="mt-4"
/>
<Code {code} />

<h2 class="mt-10 text-lg font-medium">Many photos</h2>
<p class="mt-4 text-fg-muted">
	Give the grid the whole list. The browser fetches each image only when you scroll near it, and the
	tiles keep their place until then, so nothing jumps.
</p>
<!-- Closed at first: the page is long enough, and the images load only once it is opened. -->
<div class="mt-4">
	<!-- Follows the scrolling, below the site bar, while the grid is in view. -->
	<p class="sticky top-20 z-20 w-fit rounded bg-accent px-3 py-1 text-sm text-on-accent">
		{loaded} of {many.length} images loaded
	</p>
	<Collapsible class="mt-4 border border-line">
		{#snippet summary()}Show {many.length} photos{/snippet}
		<div class="p-3" {@attach countLoaded}>
			<PhotoGrid photos={many} empty="No photos" phoneColumns={2} />
		</div>
	</Collapsible>
</div>
