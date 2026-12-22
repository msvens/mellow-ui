<script lang="ts">
	import { Checkbox, Toggle } from '#lib';
	import Select from '../../Select.svelte';
	import Code from '../../Code.svelte';
	import { tag } from '../../snippet.js';

	let checked = $state(true);
	let disabled = $state(false);
	let labelPosition = $state<'end' | 'start'>('end');

	let code = $derived(
		tag('Toggle', {
			label: 'Live updates',
			labelPosition: labelPosition === 'start' ? 'start' : undefined,
			'bind:checked': true,
			disabled
		})
	);
</script>

<svelte:head><title>Toggle · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Toggle</h1>
<p class="mt-4 text-fg-muted">
	A setting that takes effect at once. In a form with a save button, use <code>Checkbox</code>.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4">
	<Select label="labelPosition" options={['end', 'start']} bind:value={labelPosition} />
	<Checkbox label="disabled" bind:checked={disabled} />
</div>
<div class="mt-4 rounded border border-line p-6">
	<Toggle label="Live updates" bind:checked {disabled} {labelPosition} />
	<p class="mt-4 text-sm text-fg-muted">checked: <code>{checked}</code></p>
</div>
<Code {code} />
