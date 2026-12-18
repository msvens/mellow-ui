<script lang="ts">
	import { Button, type ButtonColor, type ButtonVariant } from '#lib';
	import Check from '../../Check.svelte';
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

	let code = $derived(tag('Button', { variant, color, compact, fullWidth, disabled }, 'Save'));
</script>

<svelte:head><title>Button · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Button</h1>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4">
	<Select label="variant" options={variants} bind:value={variant} />
	<Select label="color" options={colors} bind:value={color} />
	<Check label="compact" bind:checked={compact} />
	<Check label="fullWidth" bind:checked={fullWidth} />
	<Check label="disabled" bind:checked={disabled} />
</div>
<div class="mt-4 rounded border border-line p-6">
	<Button {variant} {color} {compact} {fullWidth} {disabled}>Save</Button>
</div>
<Code {code} />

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
<div class="mt-4"><Button href="/components/link" variant="outlined">Go to Link</Button></div>
<Code code={tag('Button', { href: '/components/link', variant: 'outlined' }, 'Go to Link')} />
