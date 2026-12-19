<script lang="ts">
	import { Checkbox } from '#lib';
	import Code from '../../Code.svelte';
	import { tag } from '../../snippet.js';

	let checked = $state(true);
	let disabled = $state(false);

	let code = $derived(tag('Checkbox', { label: 'Send me news', 'bind:checked': true, disabled }));
</script>

<svelte:head><title>Checkbox · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Checkbox</h1>
<p class="mt-4 text-fg-muted">
	For choices that are saved with a form, or several that go together. For a setting that takes
	effect at once, use <code>Toggle</code>.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4"><Checkbox label="disabled" bind:checked={disabled} /></div>
<div class="mt-4 rounded border border-line p-6">
	<Checkbox label="Send me news" bind:checked {disabled} />
	<p class="mt-4 text-sm text-fg-muted">checked: <code>{checked}</code></p>
</div>
<Code {code} />
