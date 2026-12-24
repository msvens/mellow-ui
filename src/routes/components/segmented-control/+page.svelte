<script lang="ts">
	import { Bars3, Squares2x2, TableCells } from 'svelte-hero-icons';
	import { SegmentedControl, type SegmentedVariant } from '#lib';
	import Code from '../../Code.svelte';
	import Select from '../../Select.svelte';

	const variants = ['joined', 'chips'] as const;
	const sizes = [
		{ value: 'small', label: 'Small' },
		{ value: 'medium', label: 'Medium' },
		{ value: 'large', label: 'Large' }
	];

	let variant = $state<SegmentedVariant>('joined');
	let size = $state('medium');
	let view = $state('grid');

	let code = $derived(`<SegmentedControl
	label="Text size"
	options={[
		{ value: 'small', label: 'Small' },
		{ value: 'medium', label: 'Medium' },
		{ value: 'large', label: 'Large' }
	]}
	bind:value={size}${variant === 'chips' ? '\n	variant="chips"' : ''}
/>`);
	const iconCode = `<SegmentedControl
	label="View"
	options={[
		{ value: 'grid', label: 'Grid', icon: Squares2x2 },
		{ value: 'list', label: 'List', icon: Bars3 },
		{ value: 'table', label: 'Table', icon: TableCells }
	]}
	bind:value={view}
/>`;
</script>

<svelte:head><title>SegmentedControl · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">SegmentedControl</h1>
<p class="mt-4 text-fg-muted">
	One choice out of a few, all in view, that takes effect at once. Radio buttons underneath, so the
	arrow keys move between them. For a choice in a form, <code>RadioGroup</code> reads better.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4">
	<Select label="variant" options={variants} bind:value={variant} />
</div>
<div class="mt-4 rounded border border-line p-6">
	<SegmentedControl label="Text size" options={sizes} bind:value={size} {variant} />
	<p class="mt-4 text-sm text-fg-muted">value: <code>{size}</code></p>
</div>
<Code {code} />

<h2 class="mt-10 text-lg font-medium">Icons</h2>
<p class="mt-4 text-fg-muted">An option with an icon shows only the icon; its label is read out.</p>
<div class="mt-4 rounded border border-line p-6">
	<SegmentedControl
		label="View"
		options={[
			{ value: 'grid', label: 'Grid', icon: Squares2x2, title: 'Grid' },
			{ value: 'list', label: 'List', icon: Bars3, title: 'List' },
			{ value: 'table', label: 'Table', icon: TableCells, title: 'Table' }
		]}
		bind:value={view}
	/>
</div>
<Code code={iconCode} />
