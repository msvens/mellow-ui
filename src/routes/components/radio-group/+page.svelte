<script lang="ts">
	import { Checkbox, RadioGroup } from '#lib';
	import Code from '../../Code.svelte';
	import Select from '../../Select.svelte';

	const directions = ['column', 'row'] as const;
	const options = [
		{ value: 'grid', label: 'Grid' },
		{ value: 'carousel', label: 'Carousel' },
		{ value: 'both', label: 'Carousel on phones' }
	];

	let value = $state('grid');
	let direction = $state<(typeof directions)[number]>('column');
	let disabled = $state(false);

	let code = $derived(`<RadioGroup
	label="Show photos as"
	options={[
		{ value: 'grid', label: 'Grid' },
		{ value: 'carousel', label: 'Carousel' },
		{ value: 'both', label: 'Carousel on phones' }
	]}
	bind:value
	direction="${direction}"${disabled ? '\n	disabled' : ''}
/>`);
</script>

<svelte:head><title>RadioGroup · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">RadioGroup</h1>
<p class="mt-4 text-fg-muted">One choice out of a few, with all of them in view.</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4">
	<Select label="direction" options={directions} bind:value={direction} />
	<Checkbox label="disabled" bind:checked={disabled} />
</div>
<div class="mt-4 rounded border border-line p-6">
	<RadioGroup label="Show photos as" {options} bind:value {direction} {disabled} />
	<p class="mt-4 text-sm text-fg-muted">value: <code>{value}</code></p>
</div>
<Code {code} />
