<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import type { NavDisplay, NavItem, NavLink } from './navbar.js';

	export interface NavbarProps {
		/** Where the brand links to. */
		href?: string;
		/** The app's name or logo, at the start of the bar. */
		brand: Snippet;
		/** The brand's accessible name, when its content reads badly: a logo, or stacked lines. */
		brandLabel?: string;
		/** The path of the page being shown, e.g. `page.url.pathname`. */
		currentPath: string;
		/** In the middle of the bar. */
		items?: NavItem[];
		/** On the right, between `leadingActions` and `actions`. */
		endItems?: NavItem[];
		/** Buttons at the far right, on phones too. */
		actions?: Snippet;
		/** Buttons before `endItems`, on phones too: there they sit just before `actions`. */
		leadingActions?: Snippet;
		/** How links look in the bar. An item without an icon always shows its label. */
		display?: NavDisplay;
		/** A lower bar. */
		dense?: boolean;
		/**
		 * `sticky` scrolls with the page, so it moves when the page bounces at the top or bottom, as on
		 * macOS and iOS. `fixed` is pinned to the window and stays put; the bar then keeps its own space
		 * free below it, so the page needs no spacer.
		 */
		position?: 'sticky' | 'fixed';
		/**
		 * The page shows faintly through the bar as it scrolls under it. `--ui-navbar-opacity` and
		 * `--ui-navbar-blur` in the theme say how much.
		 */
		translucent?: boolean;
		/** Names the bar for screen readers, e.g. "Main". Useful when a page has more than one `<nav>`. */
		'aria-label'?: string;
		/** For the bar itself. Its colours and padding give way to these. */
		class?: ClassValue;
		/**
		 * For the row inside the bar, to line it up with the page's column while the bar's background
		 * and line stay full width: the column's own width and padding, e.g. `max-w-4xl px-6`. The bar
		 * then has no padding of its own at the sides.
		 */
		contentClass?: ClassValue;
		/** Accessible name of the phone menu's button. */
		menuLabel?: string;
	}
</script>

<script lang="ts">
	/**
	 * The site bar. One row for every width, so `actions` is rendered only once. From `md` the side
	 * columns are equally wide, which keeps the middle centred whatever is in them.
	 */
	import NavbarGroup from './NavbarGroup.svelte';
	import NavbarLink from './NavbarLink.svelte';
	import NavbarMenu from './NavbarMenu.svelte';
	import { isGroup, itemKey } from './navbar.js';

	let {
		href = '/',
		brand,
		brandLabel,
		currentPath,
		items = [],
		endItems = [],
		actions,
		leadingActions,
		display = 'text',
		dense = false,
		position = 'sticky',
		translucent = false,
		menuLabel = 'Menu',
		'aria-label': ariaLabel,
		class: cls,
		contentClass
	}: NavbarProps = $props();

	const isPinned = (item: NavItem): item is NavLink => !isGroup(item) && item.pinned === true;

	let all = $derived([...items, ...endItems]);
	let pinned = $derived(all.filter(isPinned));
	let menuItems = $derived(all.filter((item) => !isPinned(item)));

	// The fixed bar's spacer is as tall as the bar: worked out at first, so the server's page is
	// right, then measured, in case the app's class changes the bar's padding.
	let measured = $state<number>();

	function measure(bar: HTMLElement) {
		// Not in every test environment (jsdom), where the worked-out height does.
		if (typeof ResizeObserver === 'undefined') return;
		const observer = new ResizeObserver(() => (measured = bar.offsetHeight));
		observer.observe(bar);
		return () => observer.disconnect();
	}
</script>

{#snippet barItem(item: NavItem)}
	{#if isGroup(item)}
		<NavbarGroup group={item} {currentPath} {display} />
	{:else}
		<NavbarLink {item} {currentPath} {display} {dense} />
	{/if}
{/snippet}

<nav
	aria-label={ariaLabel}
	{@attach position === 'fixed' && measure}
	class={[
		'top-0 z-50 border-b base:border-line base:[box-shadow:var(--ui-navbar-shadow)]',
		contentClass === undefined && 'base:px-2',
		position === 'fixed' ? 'fixed inset-x-0' : 'sticky',
		translucent
			? 'base:bg-[color-mix(in_oklab,var(--ui-surface)_var(--ui-navbar-opacity),transparent)]'
			: 'base:bg-[color-mix(in_oklab,var(--ui-surface)_var(--ui-navbar-fill),transparent)]',
		dense ? 'base:py-1' : 'base:py-2',
		cls
	]}
>
	<!-- The blur is on a layer of its own: on the bar itself, it would stop the phone menu's
	     backdrop, which is inside the bar, from blurring the page. Without translucent, the theme
	     decides (none by default). -->
	<div
		aria-hidden="true"
		class={[
			'pointer-events-none absolute inset-0 -z-10',
			translucent
				? 'backdrop-blur-(--ui-navbar-blur)'
				: '[backdrop-filter:var(--ui-navbar-backdrop)]'
		]}
	></div>
	<div
		class={[
			'mx-auto flex w-full items-center justify-between gap-2 md:grid md:grid-cols-[1fr_auto_1fr]',
			dense ? 'h-10' : 'h-12',
			contentClass
		]}
	>
		<div class="flex min-w-0 items-center">
			<a
				{href}
				aria-label={brandLabel}
				class={[
					'flex items-center gap-2 rounded-sm px-1 text-fg focus-visible:outline-(length:--ui-focus-width) focus-visible:outline-(--ui-focus-color)',
					// The padding is room for the focus ring; in the page's column, the text lines up with it.
					contentClass !== undefined && '-ml-1'
				]}
			>
				{@render brand()}
			</a>
		</div>

		<div class="hidden items-center gap-1 md:flex">
			{#each items as item (itemKey(item))}{@render barItem(item)}{/each}
		</div>

		<div class="flex items-center justify-end gap-1">
			<!-- Phones only, so first: there the buttons follow the pinned links. -->
			{#if pinned.length > 0}
				<div class="flex items-center gap-1 md:hidden">
					{#each pinned as item (item.href)}{@render barItem(item)}{/each}
				</div>
			{/if}
			{@render leadingActions?.()}
			<div class="hidden items-center gap-1 md:flex">
				{#each endItems as item (itemKey(item))}{@render barItem(item)}{/each}
			</div>
			{@render actions?.()}
			{#if menuItems.length > 0}
				<NavbarMenu items={menuItems} {currentPath} label={menuLabel} {dense} />
			{/if}
		</div>
	</div>
</nav>
{#if position === 'fixed'}
	<div
		aria-hidden="true"
		class={['shrink-0', dense ? 'h-[calc(3rem+1px)]' : 'h-[calc(4rem+1px)]']}
		style:height={measured ? `${measured}px` : undefined}
	></div>
{/if}
