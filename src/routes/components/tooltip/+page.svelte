<script lang="ts">
	import { Button, Tooltip, type TooltipPlacement } from '#lib';
	import Code from '../../Code.svelte';
	import Select from '../../Select.svelte';

	const placements = [
		'top',
		'bottom',
		'left',
		'right',
		'top-left',
		'top-right',
		'bottom-left',
		'bottom-right'
	] as const;

	let placement = $state<TooltipPlacement>('top');
	let open = $state(false);
	let anchor = $state<HTMLElement>();

	let code = $derived(`<span bind:this={anchor}>
	<Button onclick={() => (open = !open)}>Toggle</Button>
</span>
<Tooltip {anchor} {open} title="Saved" placement="${placement}" />`);
</script>

<svelte:head><title>Tooltip · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Tooltip</h1>
<p class="mt-4 text-fg-muted">
	Only the bubble: you decide when it is open. For an icon with a tooltip, use
	<code>IconButton</code>, which handles hover and keyboard focus.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4"><Select label="placement" options={placements} bind:value={placement} /></div>
<div class="mt-4 flex justify-center rounded border border-line p-12">
	<span bind:this={anchor}>
		<Button onclick={() => (open = !open)}>Toggle</Button>
	</span>
</div>
<Tooltip {anchor} {open} title="Saved" {placement} />
<Code {code} />
