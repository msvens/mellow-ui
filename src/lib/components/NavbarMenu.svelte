<script lang="ts">
	/**
	 * The phone menu and its button. The panel is placed against the bar, which is the nearest
	 * positioned ancestor, so `100%` is the bar's height. The extra 1px is the bar's border.
	 */
	import { Bars3, Icon } from 'svelte-hero-icons';
	import { dismiss } from '../attachments/dismiss.js';
	import Link from './Link.svelte';
	import { isGroup, itemKey, linkAttributes, type NavItem, type NavLink } from './navbar.js';

	interface Props {
		items: NavItem[];
		currentPath: string;
		label: string;
		dense: boolean;
	}

	let { items, currentPath, label, dense }: Props = $props();

	const id = $props.id();

	let open = $state(false);
	let button = $state<HTMLButtonElement>();

	$effect(() => {
		void currentPath;
		open = false;
	});
</script>

{#snippet link(item: NavLink)}
	{@const attributes = linkAttributes(item, currentPath)}
	{@const current = attributes['aria-current']}
	<Link
		{...attributes}
		color={current ? 'fg' : 'muted'}
		underline="never"
		class={[
			'flex items-center gap-3 px-4 text-base font-light hover:bg-surface-hover',
			dense ? 'py-2' : 'py-3'
		]}
		onclick={() => (open = false)}
	>
		{#if item.icon}<Icon src={item.icon} class="h-6 w-6" aria-hidden="true" />{/if}
		{item.label}
	</Link>
{/snippet}

<div
	class="md:hidden"
	{@attach dismiss((reason) => {
		if (open && reason === 'escape') button?.focus();
		open = false;
	})}
>
	<button
		bind:this={button}
		type="button"
		onclick={() => (open = !open)}
		aria-expanded={open}
		aria-controls={id}
		aria-label={label}
		class="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-fg-muted transition-colors hover:bg-surface-hover focus-visible:outline-(length:--ui-focus-width) focus-visible:outline-offset-(--ui-focus-offset) focus-visible:outline-(--ui-focus-color)"
	>
		<Icon src={Bars3} class="h-6 w-6" aria-hidden="true" />
	</button>

	<!-- Only for the pointer: the button and Escape close the menu from the keyboard. -->
	<div
		aria-hidden="true"
		onclick={() => (open = false)}
		class={[
			'absolute inset-x-0 top-[calc(100%+1px)] h-[calc(100dvh-100%-1px)] bg-(--ui-backdrop) backdrop-blur-(--ui-backdrop-blur) transition-opacity duration-[calc(var(--ui-duration)*4/3)] motion-reduce:transition-none',
			open ? 'opacity-100' : 'pointer-events-none opacity-0'
		]}
	></div>

	<!-- Always rendered, so it can slide. `inert` keeps it out of reach while closed. -->
	<div
		{id}
		inert={!open}
		class={[
			'absolute top-[calc(100%+1px)] right-0 h-[calc(100dvh-100%-1px)] w-56 overflow-y-auto border-l border-line bg-surface py-2 [box-shadow:var(--ui-shadow-menu)] [backdrop-filter:var(--ui-panel-backdrop)] transition-opacity duration-[calc(var(--ui-duration)*4/3)] motion-reduce:transition-none',
			open ? 'opacity-100' : 'pointer-events-none opacity-0'
		]}
	>
		<ul>
			{#each items as item, i (itemKey(item))}
				{#if isGroup(item)}
					<li class={i > 0 ? 'mt-2 border-t border-line pt-2' : ''}>
						<div id="{id}-{i}" class="px-4 py-2 text-sm font-medium text-fg-muted">
							{item.label}
						</div>
						<ul aria-labelledby="{id}-{i}">
							{#each item.items as child (child.href)}
								<li>{@render link(child)}</li>
							{/each}
						</ul>
					</li>
				{:else}
					<li>{@render link(item)}</li>
				{/if}
			{/each}
		</ul>
	</div>
</div>
