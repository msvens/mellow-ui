<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowPath, ArrowRight, PencilSquare, Trash } from 'svelte-hero-icons';
	import { Checkbox, IconButton, type IconButtonSize } from '#lib';
	import Code from '../../Code.svelte';
	import Select from '../../Select.svelte';
	import { tag } from '../../snippet.js';

	const sizes = ['small', 'medium', 'large'] as const;

	let size = $state<IconButtonSize>('medium');
	let disabled = $state(false);
	let busy = $state(false);

	let code = $derived(
		tag('IconButton', { icon: '{ArrowPath}', title: 'Refresh', size, disabled, busy })
	);
</script>

<svelte:head><title>IconButton · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">IconButton</h1>
<p class="mt-4 text-fg-muted">
	A round button with a tooltip. <code>title</code> is both the tooltip and the accessible name.
	Icons come from <code>svelte-hero-icons</code>, which the app installs.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4">
	<Select label="size" options={sizes} bind:value={size} />
	<Checkbox label="disabled" bind:checked={disabled} />
	<Checkbox label="busy" bind:checked={busy} />
</div>
<div class="mt-4 rounded border border-line p-6">
	<IconButton icon={ArrowPath} title="Refresh" {size} {disabled} {busy} />
</div>
<Code {code} />

<h2 class="mt-10 text-lg font-medium">Sizes</h2>
<div class="mt-4 flex items-center gap-3">
	{#each sizes as size (size)}
		<IconButton icon={PencilSquare} title="Edit ({size})" {size} />
	{/each}
</div>

<h2 class="mt-10 text-lg font-medium">On an image</h2>
<p class="mt-4 text-fg-muted">
	<code>background</code> takes any CSS colour. The icon then inherits the text colour around it.
</p>
<div class="mt-4 flex gap-3 rounded bg-linear-to-r from-sky-500 to-emerald-500 p-6 text-white">
	<IconButton icon={Trash} title="Delete" background="rgb(0 0 0 / 0.5)" />
</div>
<Code
	code={tag('IconButton', {
		icon: '{Trash}',
		title: 'Delete',
		background: 'rgb(0 0 0 / 0.5)'
	})}
/>

<h2 class="mt-10 text-lg font-medium">Other content</h2>
<div class="mt-4"><IconButton title="Svenska">🇸🇪</IconButton></div>
<Code code={tag('IconButton', { title: 'Svenska' }, '🇸🇪')} />

<h2 class="mt-10 text-lg font-medium">As a link</h2>
<p class="mt-4 text-fg-muted">With <code>href</code> it renders an anchor.</p>
<div class="mt-4">
	<IconButton href={resolve('/components/link')} icon={ArrowRight} title="Go to Link" />
</div>
<Code
	code={tag('IconButton', { href: '/components/link', icon: '{ArrowRight}', title: 'Go to Link' })}
/>
