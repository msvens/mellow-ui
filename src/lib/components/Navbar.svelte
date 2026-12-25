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
		/** Names the bar for screen readers, e.g. "Main". Useful when a page has more than one `<nav>`. */
		'aria-label'?: string;
		/** For the bar itself. Its colours and padding give way to these. */
		class?: ClassValue;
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
		menuLabel = 'Menu',
		'aria-label': ariaLabel,
		class: cls
	}: NavbarProps = $props();

	const isPinned = (item: NavItem): item is NavLink => !isGroup(item) && item.pinned === true;

	let all = $derived([...items, ...endItems]);
	let pinned = $derived(all.filter(isPinned));
	let menuItems = $derived(all.filter((item) => !isPinned(item)));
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
	class={[
		'sticky top-0 z-50 border-b soft:border-line soft:bg-surface soft:px-2',
		dense ? 'soft:py-1' : 'soft:py-2',
		cls
	]}
>
	<div
		class={[
			'flex items-center justify-between gap-2 md:grid md:grid-cols-[1fr_auto_1fr]',
			dense ? 'h-10' : 'h-12'
		]}
	>
		<div class="flex min-w-0 items-center">
			<a
				{href}
				aria-label={brandLabel}
				class="flex items-center gap-2 rounded-sm px-1 text-fg focus-visible:outline-(length:--ui-focus-width) focus-visible:outline-(--ui-focus-color)"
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
