<script lang="ts">
	import { ChevronLeft, ChevronRight } from 'svelte-hero-icons';
	import IconButton from './IconButton.svelte';
	import { pageTokens, type TablePageLabels } from './table.js';

	interface Props {
		page: number;
		pages: number;
		labels: TablePageLabels;
		onchange: (page: number) => void;
	}

	let { page, pages, labels, onchange }: Props = $props();
</script>

<nav aria-label={labels.pages} class="flex items-center justify-center gap-1">
	<IconButton
		icon={ChevronLeft}
		title={labels.previous}
		size="small"
		disabled={page === 1}
		onclick={() => onchange(page - 1)}
	/>
	{#each pageTokens(page, pages) as token, i (token ?? `gap-${i}`)}
		{#if token === null}
			<span class="w-8 text-center text-fg-muted" aria-hidden="true">…</span>
		{:else}
			<button
				type="button"
				onclick={() => onchange(token)}
				aria-current={token === page ? 'page' : undefined}
				class={[
					'min-w-8 cursor-pointer rounded-(--ui-radius-field) px-1.5 py-1 text-sm tabular-nums transition-colors',
					'focus-visible:outline-(length:--ui-focus-width) focus-visible:outline-offset-(--ui-focus-offset) focus-visible:outline-(--ui-focus-color)',
					token === page ? 'bg-accent/(--ui-fill) text-on-accent' : 'text-fg hover:bg-surface-hover'
				]}
			>
				{token}
			</button>
		{/if}
	{/each}
	<IconButton
		icon={ChevronRight}
		title={labels.next}
		size="small"
		disabled={page === pages}
		onclick={() => onchange(page + 1)}
	/>
</nav>
