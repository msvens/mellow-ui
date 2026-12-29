<script lang="ts">
	import { ChevronDown, Icon } from 'svelte-hero-icons';
	import { dismiss } from '../attachments/dismiss.js';
	import Link from './Link.svelte';
	import { currentFor, linkAttributes, type NavDisplay, type NavGroup } from './navbar.js';

	interface Props {
		group: NavGroup;
		currentPath: string;
		display: NavDisplay;
	}

	let { group, currentPath, display }: Props = $props();

	const id = $props.id();

	let open = $state(false);
	let button = $state<HTMLButtonElement>();

	let active = $derived(
		group.items.some((item) => !item.external && currentFor(currentPath, item.href))
	);
	let iconOnly = $derived(display === 'icon' && group.icon !== undefined);

	$effect(() => {
		void currentPath;
		open = false;
	});
</script>

<div
	class="relative"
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
		aria-label={iconOnly ? group.label : undefined}
		class={[
			'inline-flex cursor-pointer items-center gap-1.5 rounded-sm px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors hover:bg-surface-hover hover:text-fg',
			'focus-visible:outline-(length:--ui-focus-width) focus-visible:outline-offset-(--ui-focus-offset) focus-visible:outline-(--ui-focus-color)',
			active ? 'text-fg' : 'text-fg-muted'
		]}
	>
		{#if display !== 'text' && group.icon}
			<Icon src={group.icon} class="h-5 w-5" aria-hidden="true" />
		{/if}
		{#if !iconOnly}{group.label}{/if}
		<Icon src={ChevronDown} class="h-4 w-4" aria-hidden="true" />
	</button>

	<!-- Always rendered, so it can fade. `inert` keeps it out of reach while closed. -->
	<ul
		{id}
		inert={!open}
		class={[
			'absolute right-0 mt-2 w-52 rounded-(--ui-radius-box) border-(length:--ui-border-width) border-(--ui-panel-border) bg-(--ui-surface-raised) py-1 [box-shadow:var(--ui-shadow-menu)] [backdrop-filter:var(--ui-panel-backdrop)] transition-all duration-(--ui-duration) motion-reduce:transition-none',
			open ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
		]}
	>
		{#each group.items as item (item.href)}
			{@const attributes = linkAttributes(item, currentPath)}
			{@const current = attributes['aria-current']}
			<li>
				<Link
					{...attributes}
					color={current ? 'fg' : 'muted'}
					underline="never"
					class="flex items-center gap-2 px-4 py-2 text-sm hover:bg-surface-hover"
					onclick={() => (open = false)}
				>
					{#if item.icon}<Icon src={item.icon} class="h-4 w-4" aria-hidden="true" />{/if}
					{item.label}
				</Link>
			</li>
		{/each}
	</ul>
</div>
