<script lang="ts">
	import { Icon } from 'svelte-hero-icons';
	import IconButton from './IconButton.svelte';
	import Link from './Link.svelte';
	import { currentFor, type NavDisplay, type NavLink } from './navbar.js';

	interface Props {
		item: NavLink;
		currentPath: string;
		display: NavDisplay;
		dense: boolean;
	}

	let { item, currentPath, display, dense }: Props = $props();

	let current = $derived(currentFor(currentPath, item.href));
</script>

{#if display === 'icon' && item.icon}
	<IconButton
		href={item.href}
		icon={item.icon}
		title={item.label}
		size={dense ? 'medium' : 'large'}
		aria-current={current}
	/>
{:else}
	<Link
		href={item.href}
		color={current ? 'fg' : 'muted'}
		underline="never"
		class="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium whitespace-nowrap hover:bg-surface-hover"
		aria-current={current}
	>
		{#if display === 'both' && item.icon}
			<Icon src={item.icon} class="h-5 w-5" aria-hidden="true" />
		{/if}
		{item.label}
	</Link>
{/if}
