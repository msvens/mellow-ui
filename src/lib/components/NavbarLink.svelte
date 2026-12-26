<script lang="ts">
	import { Icon } from 'svelte-hero-icons';
	import IconButton from './IconButton.svelte';
	import Link from './Link.svelte';
	import { linkAttributes, type NavDisplay, type NavLink } from './navbar.js';

	interface Props {
		item: NavLink;
		currentPath: string;
		display: NavDisplay;
		dense: boolean;
	}

	let { item, currentPath, display, dense }: Props = $props();

	let attributes = $derived(linkAttributes(item, currentPath));
	let current = $derived(attributes['aria-current']);
</script>

{#if display === 'icon' && item.icon}
	<IconButton
		{...attributes}
		icon={item.icon}
		title={item.label}
		size={dense ? 'medium' : 'large'}
	/>
{:else}
	<Link
		{...attributes}
		color={current ? 'fg' : 'muted'}
		underline="never"
		class="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium whitespace-nowrap hover:bg-surface-hover"
	>
		{#if display === 'both' && item.icon}
			<Icon src={item.icon} class="h-5 w-5" aria-hidden="true" />
		{/if}
		{item.label}
	</Link>
{/if}
