<script lang="ts">
	import { resolve } from '$app/paths';
	import { Checkbox, Button, type ButtonColor, type ButtonVariant } from '#lib';
	import Code from '../../Code.svelte';
	import Select from '../../Select.svelte';
	import { tag } from '../../snippet.js';

	const variants = ['contained', 'outlined', 'text'] as const;
	const colors = ['default', 'primary', 'warning', 'error'] as const;

	let variant = $state<ButtonVariant>('contained');
	let color = $state<ButtonColor>('primary');
	let compact = $state(false);
	let fullWidth = $state(false);
	let disabled = $state(false);
	let shadow = $state(false);

	let code = $derived(tag('Button', { variant, color, compact, fullWidth, disabled }, 'Save'));
</script>

<svelte:head><title>Button · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Button</h1>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4">
	<Select label="variant" options={variants} bind:value={variant} />
	<Select label="color" options={colors} bind:value={color} />
	<Checkbox label="compact" bind:checked={compact} />
	<Checkbox label="fullWidth" bind:checked={fullWidth} />
	<Checkbox label="disabled" bind:checked={disabled} />
	<Checkbox label="shadow" bind:checked={shadow} />
</div>
<div class="mt-4 rounded border border-line p-6">
	<Button
		{variant}
		{color}
		{compact}
		{fullWidth}
		{disabled}
		class={shadow ? '[--ui-button-shadow:var(--shadow-lg)]' : ''}
	>
		Save
	</Button>
</div>
<Code {code} />
{#if shadow}
	<p class="mt-4 text-fg-muted">
		The shadow is a theme setting, for all buttons in the app except the <code>text</code> variant:
	</p>
	<Code code={`:root {\n	--ui-button-shadow: var(--shadow-lg);\n}`} />
{/if}

<h2 class="mt-10 text-lg font-medium">Variants</h2>
<div class="mt-4 space-y-4">
	{#each variants as variant (variant)}
		<div class="flex flex-wrap items-center gap-3">
			<span class="w-24 text-sm text-fg-muted">{variant}</span>
			{#each colors as color (color)}
				<Button {variant} {color}>{color}</Button>
			{/each}
		</div>
	{/each}
</div>

<h2 class="mt-10 text-lg font-medium">As a link</h2>
<p class="mt-4 text-fg-muted">With <code>href</code> it renders an anchor.</p>
<div class="mt-4">
	<Button href={resolve('/components/link')} variant="outlined">Go to Link</Button>
</div>
<Code code={tag('Button', { href: '/components/link', variant: 'outlined' }, 'Go to Link')} />
