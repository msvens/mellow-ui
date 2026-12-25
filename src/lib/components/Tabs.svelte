<script module lang="ts">
	export interface TabItem<T> {
		/** What `value` becomes when it is chosen. */
		value: T;
		/** Its text. */
		label: string;
		/** A second, smaller line, e.g. a round's date. */
		sublabel?: string;
		/** Makes the tabs links, for tabs that are pages. Give it to all of them or none. */
		href?: string;
		/** It can't be chosen. */
		disabled?: boolean;
	}

	export interface TabsProps<T> {
		/** The tabs, in order. */
		items: readonly TabItem<T>[];
		/** The chosen tab. For links, the current page's. */
		value?: T;
		/** Called when the visitor chooses a tab, with its value. Not for links. */
		onchange?: (value: T) => void;
		/** Names the strip for screen readers, e.g. "Results". */
		label: string;
		/** Less padding and smaller text. */
		compact?: boolean;
		/** For the strip. */
		class?: string;
	}
</script>

<script lang="ts" generics="T extends string | number">
	/**
	 * A strip with a line under the chosen tab. As buttons it switches what the page shows: Tab
	 * reaches the chosen one, and the arrow keys move along. As links it is a small menu of pages. It
	 * scrolls sideways when it doesn't fit, keeping the chosen tab in view.
	 */
	let {
		items,
		value = $bindable(),
		onchange,
		label,
		compact = false,
		class: cls = ''
	}: TabsProps<T> = $props();

	let strip = $state<HTMLElement>();
	let links = $derived(items.some((item) => item.href !== undefined));
	let enabled = $derived(items.filter((item) => !item.disabled));
	// Tab goes to the chosen tab, or the first that can be chosen.
	let focusable = $derived(
		enabled.some((item) => item.value === value) ? value : enabled[0]?.value
	);

	function choose(item: TabItem<T>) {
		if (item.disabled || item.value === value) return;
		value = item.value;
		onchange?.(item.value);
	}

	function onkeydown(event: KeyboardEvent) {
		const at = enabled.findIndex((item) => item.value === focusable);
		const next = {
			ArrowRight: at + 1,
			ArrowLeft: at - 1,
			Home: 0,
			End: enabled.length - 1
		}[event.key];
		if (next === undefined || enabled.length === 0) return;
		event.preventDefault();
		const item = enabled[(next + enabled.length) % enabled.length];
		choose(item);
		strip?.querySelector<HTMLElement>(`[data-tab="${items.indexOf(item)}"]`)?.focus();
	}

	// Scrolls the strip, never the page as `scrollIntoView` would. At once the first time, smoothly
	// after that.
	let placed = false;
	$effect(() => {
		void value;
		const tab = strip?.querySelector<HTMLElement>('[data-chosen]');
		if (!strip || !tab) return;
		const [outer, inner] = [strip.getBoundingClientRect(), tab.getBoundingClientRect()];
		const left = strip.scrollLeft + inner.left - outer.left - (outer.width - inner.width) / 2;
		strip.scrollTo?.({ left, behavior: placed ? 'smooth' : 'auto' });
		placed = true;
	});

	let tabClasses = $derived([
		'-mb-(--ui-border-width) shrink-0 border-b-[calc(var(--ui-border-width)*2)] text-left font-medium whitespace-nowrap transition-colors',
		compact ? 'px-3 py-2 text-xs md:text-sm' : 'px-4 py-3 text-sm',
		'focus-visible:outline-(length:--ui-focus-width) focus-visible:-outline-offset-(--ui-focus-width) focus-visible:outline-(--ui-focus-color)',
		'disabled:cursor-not-allowed disabled:opacity-50'
	]);
	const chosenClasses = 'border-accent text-fg';
	const idleClasses = 'cursor-pointer border-transparent text-fg-muted hover:text-fg';
</script>

{#snippet content(item: { label: string; sublabel?: string })}
	<span class="block">{item.label}</span>
	{#if item.sublabel}
		<span class="block text-xs font-normal text-fg-muted">{item.sublabel}</span>
	{/if}
{/snippet}

{#if links}
	<nav aria-label={label} class={cls}>
		<div
			bind:this={strip}
			class="flex overflow-x-auto border-b-(length:--ui-border-width) border-line"
		>
			{#each items as item, index (item.value)}
				{@const chosen = item.value === value}
				<a
					href={item.href}
					data-tab={index}
					data-chosen={chosen || undefined}
					aria-current={chosen ? 'page' : undefined}
					class={[tabClasses, chosen ? chosenClasses : idleClasses]}
				>
					{@render content(item)}
				</a>
			{/each}
		</div>
	</nav>
{:else}
	<div
		bind:this={strip}
		role="tablist"
		aria-label={label}
		tabindex="-1"
		{onkeydown}
		class={['flex overflow-x-auto border-b-(length:--ui-border-width) border-line', cls]}
	>
		{#each items as item, index (item.value)}
			{@const chosen = item.value === value}
			<button
				type="button"
				role="tab"
				data-tab={index}
				data-chosen={chosen || undefined}
				aria-selected={chosen}
				tabindex={item.value === focusable ? 0 : -1}
				disabled={item.disabled}
				onclick={() => choose(item)}
				class={[tabClasses, chosen ? chosenClasses : idleClasses]}
			>
				{@render content(item)}
			</button>
		{/each}
	</div>
{/if}
