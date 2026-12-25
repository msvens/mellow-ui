<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { Photo } from './photo.js';

	export interface PhotoGridProps<T extends Photo> {
		/** In order, each a link to its `href`. */
		photos: T[];
		/** Shown instead of the grid when there are no photos. */
		empty: string | Snippet;
		/** Columns from the `md` breakpoint up. */
		columns?: number;
		/** Columns on phones. The same number when left out. */
		phoneColumns?: number;
		/** Pixels between photos. */
		gap?: number;
		/** Width by height of the tiles, such as `3 / 2` or `1.5`. Photos are cropped to fit. */
		aspectRatio?: number | string;
		/** Fades a photo, e.g. one that visitors don't see. */
		isDimmed?: (photo: T) => boolean;
		/** A bar along the bottom of each photo, outside its link. Put buttons in here. */
		overlay?: Snippet<[photo: T, index: number]>;
		/** For the grid. */
		class?: string;
	}
</script>

<script lang="ts" generics="T extends Photo">
	import VideoBadge from './VideoBadge.svelte';

	let {
		photos,
		empty,
		columns = 3,
		phoneColumns = columns,
		gap = 4,
		aspectRatio = 1,
		isDimmed,
		overlay,
		class: cls = ''
	}: PhotoGridProps<T> = $props();
</script>

{#if photos.length === 0}
	{#if typeof empty === 'string'}
		<p class={['soft:py-8 soft:text-center soft:text-fg-muted', cls]}>{empty}</p>
	{:else}
		{@render empty()}
	{/if}
{:else}
	<!-- The numbers go in as CSS variables: Tailwind can't see a class built from a prop. -->
	<div
		class={[
			'grid w-full grid-cols-[repeat(var(--phone-columns),minmax(0,1fr))] md:grid-cols-[repeat(var(--columns),minmax(0,1fr))]',
			cls
		]}
		style:--columns={columns}
		style:--phone-columns={phoneColumns}
		style:gap="{gap}px"
	>
		{#each photos as photo, index (photo.id)}
			<!-- The background holds the photo's place until the browser has loaded it. -->
			<div
				class="group relative bg-surface-hover focus-within:z-10"
				style:aspect-ratio={aspectRatio}
			>
				<a
					href={photo.href}
					class="absolute inset-0 overflow-hidden focus-visible:outline-(length:--ui-focus-width) focus-visible:outline-offset-(--ui-focus-offset) focus-visible:outline-(--ui-focus-color)"
				>
					<!-- `loading` comes before `src`, or some browsers start fetching before they see it. -->
					<img
						loading="lazy"
						decoding="async"
						src={photo.src}
						alt={photo.alt}
						class={[
							'h-full w-full object-cover transition duration-[calc(var(--ui-duration)*2)] ease-in-out group-hover:scale-105',
							isDimmed?.(photo) && 'opacity-25'
						]}
					/>
				</a>
				{#if photo.duration !== undefined}<VideoBadge duration={photo.duration} />{/if}
				{#if overlay}
					<div
						class="absolute inset-x-0 bottom-0 z-10 flex items-center justify-end bg-black/50 p-1 text-white md:p-2"
					>
						{@render overlay(photo, index)}
					</div>
				{/if}
			</div>
		{/each}
	</div>
{/if}
