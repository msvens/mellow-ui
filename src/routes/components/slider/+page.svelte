<script lang="ts">
	import { Checkbox, Slider } from '#lib';
	import Code from '../../Code.svelte';
	import { tag } from '../../snippet.js';

	let value = $state(40);
	let showValue = $state(true);
	let ends = $state(false);
	let hint = $state(false);
	let inactive = $state(false);
	let disabled = $state(false);

	let code = $derived(
		tag('Slider', {
			label: 'Form',
			'bind:value': '{value}',
			step: '{5}',
			valueText: showValue ? '{(value) => `${value}%`}' : undefined,
			startLabel: ends ? 'Recent' : undefined,
			endLabel: ends ? 'Whole career' : undefined,
			hint: hint ? 'How much recent results count' : undefined,
			inactive,
			disabled
		})
	);

	// A weight that 0 switches off, as in top-athletes.
	let weights = $state({ peak: 40, titles: 0, longevity: 25 });
	const weightText = (value: number) => (value === 0 ? 'Off' : `${value}%`);
	let balance = $state(50);

	const weightsCode = `<Slider
	label="Titles"
	bind:value={titles}
	step={5}
	valueText={(value) => (value === 0 ? 'Off' : \`\${value}%\`)}
	inactive={titles === 0}
	oninput={rerank}
/>`;
	const balanceCode = `<Slider aria-label="Balance" bind:value={balance} startLabel="Peak" endLabel="Longevity" />`;
</script>

<svelte:head><title>Slider · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Slider</h1>
<p class="mt-4 text-fg-muted">
	A number in a range, for something tried by feel: a weight, a balance, a size. It is a range
	input, so the arrow keys, Home and End move it, and screen readers know it.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4">
	<Checkbox label="valueText" bind:checked={showValue} />
	<Checkbox label="startLabel, endLabel" bind:checked={ends} />
	<Checkbox label="hint" bind:checked={hint} />
	<Checkbox label="inactive" bind:checked={inactive} />
	<Checkbox label="disabled" bind:checked={disabled} />
</div>
<div class="mt-4 rounded border border-line p-6">
	<Slider
		label="Form"
		bind:value
		step={5}
		valueText={showValue ? (value) => `${value}%` : undefined}
		startLabel={ends ? 'Recent' : undefined}
		endLabel={ends ? 'Whole career' : undefined}
		hint={hint ? 'How much recent results count' : undefined}
		{inactive}
		{disabled}
		class="max-w-sm"
	/>
	<p class="mt-4 text-sm text-fg-muted">value: <code>{value}</code></p>
</div>
<Code {code} />

<h2 class="mt-10 text-lg font-medium">Weights that switch off</h2>
<p class="mt-4 text-fg-muted">
	<code>valueText</code> says what a value means, here <code>Off</code> at 0, and screen readers
	hear that instead of the number. <code>inactive</code> fades a slider that is off, but it can
	still be moved to switch it on. <code>oninput</code> is called while it is dragged, so a result can
	follow it live.
</p>
<div class="mt-4 grid max-w-sm gap-4 rounded border border-line p-6">
	{#each Object.keys(weights) as (keyof typeof weights)[] as key (key)}
		<Slider
			label={key[0].toUpperCase() + key.slice(1)}
			bind:value={weights[key]}
			step={5}
			valueText={weightText}
			inactive={weights[key] === 0}
		/>
	{/each}
</div>
<Code code={weightsCode} />

<h2 class="mt-10 text-lg font-medium">Between two ends</h2>
<p class="mt-4 text-fg-muted">
	<code>startLabel</code> and <code>endLabel</code> name the ends, for a slider that balances two things.
	Screen readers hear them with it.
</p>
<div class="mt-4 max-w-sm rounded border border-line p-6">
	<Slider aria-label="Balance" bind:value={balance} startLabel="Peak" endLabel="Longevity" />
</div>
<Code code={balanceCode} />
