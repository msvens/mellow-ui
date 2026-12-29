<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type {
		TableColumn,
		TableDensity,
		TablePageLabels,
		TablePhoneDensity,
		TablePhoneLayout,
		TableSort
	} from './table.js';

	export interface TableProps<T> {
		/** The rows, in their original order. */
		data: T[];
		/** In order. Each says what goes in its cells. */
		columns: TableColumn<T>[];
		/** A key that stays with the row when it moves. `index` is its place in `data`, for rows without an id. */
		getRowKey: (row: T, index: number) => string | number;
		/** Shown instead of the table when there are no rows. */
		empty: string | Snippet;
		/**
		 * While a new list is coming, e.g. "Loading…". Shown in place of the table while there are no
		 * rows; with rows, they are dimmed until it is gone, and screen readers hear it. Leave it out for
		 * a refresh that should go unnoticed.
		 */
		loading?: string;
		/** Why the rows couldn't be had. Shown instead of the table, and read out. */
		error?: string;
		/** The table's accessible name, where no heading says what it is. */
		label?: string;
		/**
		 * Makes rows clickable with the pointer. Clicks on links and buttons in the row are left
		 * alone. Put a real link in one of the cells for the keyboard.
		 */
		onRowClick?: (row: T) => void;
		/**
		 * Draws a heavier line under a row, to mark a cut-off. Only in the original order: the line
		 * means nothing once the rows are sorted some other way.
		 */
		rowDivider?: (row: T, index: number) => boolean;
		/** The sort to start with. After that it is the visitor's. */
		defaultSort?: TableSort;
		/** Rows per page. Without it every row is shown. */
		pageSize?: number;
		/**
		 * The page buttons' accessible names and the range text, for another language. Only with
		 * `pageSize`.
		 */
		pageLabels?: TablePageLabels;
		density?: TableDensity;
		phoneDensity?: TablePhoneDensity;
		phoneLayout?: TablePhoneLayout;
		/** Shades every other row. */
		striped?: boolean;
		/** Highlight the row under the pointer. */
		hover?: boolean;
		/** For what is shown: the table, or the loading, error or empty text. */
		class?: string;
	}
</script>

<script lang="ts" generics="T">
	import { untrack } from 'svelte';
	import Notice from './Notice.svelte';
	import Pagination from './Pagination.svelte';
	import { cellText, clampPage, nextSort, pageCount, sortRows } from './table.js';

	let {
		data,
		columns,
		getRowKey,
		loading,
		error,
		empty,
		label,
		onRowClick,
		rowDivider,
		defaultSort,
		pageSize,
		pageLabels = {
			pages: 'Pages',
			previous: 'Previous page',
			next: 'Next page',
			range: (first, last, total) => `${first}–${last} of ${total}`
		},
		density = 'normal',
		phoneDensity = 'compact',
		phoneLayout = 'auto',
		striped = true,
		hover = true,
		class: cls = ''
	}: TableProps<T> = $props();

	let sort = $state<TableSort | null>(untrack(() => defaultSort) ?? null);
	let requestedPage = $state(1);

	let sorted = $derived(sortRows(data, columns, sort));
	/** Each row's place in `data`, which sorting doesn't change. */
	let places = $derived(new Map(data.map((row, place) => [row, place])));
	let pages = $derived(pageSize ? pageCount(data.length, pageSize) : 1);
	let page = $derived(pageSize ? clampPage(requestedPage, data.length, pageSize) : 1);
	let offset = $derived(pageSize ? (page - 1) * pageSize : 0);
	let visible = $derived(pageSize ? sorted.slice(offset, offset + pageSize) : sorted);

	const phoneText: Record<TablePhoneDensity, string> = {
		compact: 'text-xs leading-tight',
		micro: 'text-[10px] leading-tight'
	};
	const phonePadding: Record<TablePhoneDensity, string> = {
		compact: 'px-1.5 py-1',
		micro: 'px-0.5 py-0.5'
	};
	const text: Record<TableDensity, string> = {
		compact: 'md:text-xs md:leading-tight',
		normal: 'md:text-sm md:leading-normal',
		comfortable: 'md:text-sm md:leading-relaxed'
	};
	const padding: Record<TableDensity, string> = {
		compact: 'md:px-2 md:py-1',
		normal: 'md:p-2',
		comfortable: 'md:p-3'
	};
	const alignment = { left: 'text-left', center: 'text-center', right: 'text-right' };
	// The cell takes its row's background, which is solid, to cover what scrolls under it. The line
	// is a shadow because a border doesn't move with the cell when borders are collapsed.
	const pinned = {
		// Frosted in a theme with a see-through page colour, so rows scrolling under don't show through.
		left: 'sticky left-0 z-10 bg-inherit shadow-[inset_-1px_0_0_var(--ui-line)] [backdrop-filter:var(--ui-panel-backdrop)]',
		right:
			'sticky right-0 z-10 bg-inherit shadow-[inset_1px_0_0_var(--ui-line)] [backdrop-filter:var(--ui-panel-backdrop)]'
	};

	function cellClasses(column: TableColumn<T>) {
		return [
			phonePadding[phoneDensity],
			padding[density],
			alignment[column.align ?? 'left'],
			column.noWrap && 'whitespace-nowrap',
			column.hideBelow === 'sm'
				? 'hidden sm:table-cell'
				: (column.hideBelow === 'md' || column.hideOnPhone) && 'hidden md:table-cell',
			column.sticky && pinned[column.sticky]
		];
	}

	function ariaSort(column: TableColumn<T>) {
		if (!column.sortValue) return undefined;
		if (sort?.columnId !== column.id) return 'none';
		return sort.direction === 'asc' ? 'ascending' : 'descending';
	}

	function sortBy(column: TableColumn<T>) {
		sort = nextSort(sort, column);
		// The same page number would now show unrelated rows.
		requestedPage = 1;
	}

	function rowClick(event: MouseEvent, row: T) {
		const target = event.target as Element;
		if (target.closest('a, button, input, select, textarea, label')) return;
		// The end of selecting text in the row, not a click on it.
		if (window.getSelection()?.toString()) return;
		onRowClick?.(row);
	}
</script>

{#if error}
	<Notice variant="line" tone="error" live class={cls}>{error}</Notice>
{:else if loading && data.length === 0}
	<Notice variant="line" live class={cls}>{loading}</Notice>
{:else if data.length === 0}
	{#if typeof empty === 'string'}
		<p class={['base:py-8 base:text-center base:text-fg-muted', cls]}>{empty}</p>
	{:else}
		{@render empty()}
	{/if}
{:else}
	<div class={cls}>
		{#snippet headerContent(column: TableColumn<T>)}
			{#if column.headerSnippet}{@render column.headerSnippet(column)}{:else}{column.header}{/if}
		{/snippet}

		{#if pageSize && pages > 1}
			<p class="mb-2 text-sm text-fg-muted">
				{pageLabels.range(offset + 1, offset + visible.length, data.length)}
			</p>
		{/if}

		<!-- Always there, so that screen readers notice when it fills. -->
		<p role="status" class="sr-only">{loading ?? ''}</p>

		<!-- A table that is too wide scrolls in here, and never makes the page wider. -->
		<div class="overflow-x-auto">
			<table
				aria-label={label}
				aria-busy={loading ? true : undefined}
				class={[
					'w-full text-fg',
					phoneText[phoneDensity],
					text[density],
					phoneLayout === 'fixed' && 'table-fixed md:table-auto'
				]}
			>
				<thead>
					<tr class="border-b border-line bg-surface">
						{#each columns as column (column.id)}
							<th
								scope="col"
								style:width={column.width}
								aria-sort={ariaSort(column)}
								class={[
									cellClasses(column),
									'font-medium text-fg-muted',
									// The button covers the whole cell, so all of it can be clicked and is shaded.
									column.sortValue && 'hover:bg-surface-hover',
									column.sortValue && !column.sticky && 'relative',
									column.headerClass
								]}
							>
								{#if column.sortValue}
									<!-- The arrow's space is always there, so sorting doesn't move anything. It is
									     on the inside of a right-aligned header, to keep that in line with its column. -->
									<button
										type="button"
										onclick={() => sortBy(column)}
										class={[
											'inline-flex cursor-pointer items-center gap-1 rounded-sm align-bottom after:absolute after:inset-0 hover:text-fg focus-visible:outline-(length:--ui-focus-width) focus-visible:outline-(--ui-focus-color)',
											column.align === 'right' && 'flex-row-reverse'
										]}
									>
										<span>{@render headerContent(column)}</span>
										<svg
											aria-hidden="true"
											viewBox="0 0 10 10"
											class={[
												'size-[0.85em] shrink-0 fill-link',
												sort?.columnId !== column.id && 'invisible',
												sort?.direction === 'desc' && 'rotate-180'
											]}
										>
											<path d="M5 1 10 9H0Z" />
										</svg>
									</button>
								{:else}
									{@render headerContent(column)}
								{/if}
							</th>
						{/each}
					</tr>
				</thead>
				<tbody class={['transition-opacity', loading && 'opacity-50']}>
					{#each visible as row, index (getRowKey(row, places.get(row)!))}
						<tr
							onclick={onRowClick ? (event) => rowClick(event, row) : undefined}
							class={[
								!sort && rowDivider?.(row, offset + index)
									? 'border-b-2 border-b-fg-muted'
									: 'border-b border-line',
								striped && index % 2 === 1
									? 'bg-[color-mix(in_oklab,var(--ui-surface),var(--ui-surface-hover)_45%)]'
									: 'bg-surface',
								hover && 'transition-colors hover:bg-surface-hover',
								onRowClick && 'cursor-pointer'
							]}
						>
							{#each columns as column (column.id)}
								<!-- Right-aligned columns hold numbers; a theme may give them their own font. -->
								<td
									class={[
										cellClasses(column),
										column.align === 'right' && '[font-family:var(--ui-font-numbers,inherit)]',
										column.cellClass
									]}
								>
									{#if column.cell}{@render column.cell(row)}{:else}{cellText(row, column)}{/if}
								</td>
							{/each}
						</tr>
					{/each}
				</tbody>
			</table>
		</div>

		{#if pageSize && pages > 1}
			<div class="mt-4">
				<Pagination
					{page}
					{pages}
					labels={pageLabels}
					onchange={(next) => (requestedPage = next)}
				/>
			</div>
		{/if}
	</div>
{/if}
