<script lang="ts">
	import { Badge, Checkbox, type BadgeTone, type BadgeVariant } from '#lib';
	import Code from '../../Code.svelte';
	import Select from '../../Select.svelte';
	import { tag } from '../../snippet.js';

	const tones = ['muted', 'info', 'success', 'warning', 'error'] as const;
	const variants = ['tinted', 'solid', 'outlined'] as const;

	let tone = $state<BadgeTone>('success');
	let variant = $state<BadgeVariant>('tinted');
	let withTooltip = $state(false);

	const tooltip = 'Games in this group are not rated.';
	let code = $derived(
		tag(
			'Badge',
			{
				tone: tone === 'muted' ? undefined : tone,
				variant: variant === 'tinted' ? undefined : variant,
				tooltip: withTooltip ? tooltip : undefined
			},
			'Finished'
		)
	);
	const countCode = `<Badge tone="error" variant="solid" label="{count} need attention">{count}</Badge>`;
	const tagsCode = `{#each skills as skill (skill)}
	<Badge variant="outlined" class="px-3 py-1 text-sm">{skill}</Badge>
{/each}`;
	const ownCode = `<Badge class="bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300">
	Prize
</Badge>`;
</script>

<svelte:head><title>Badge · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Badge</h1>
<p class="mt-4 text-fg-muted">
	A short label next to something: a status, a count or a tag. Its corners follow the theme.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap items-center gap-4">
	<Select label="tone" options={tones} bind:value={tone} />
	<Select label="variant" options={variants} bind:value={variant} />
	<Checkbox label="tooltip" bind:checked={withTooltip} />
</div>
<div class="mt-4 rounded border border-line p-6">
	<span class="text-sm">Spring Cup</span>
	<Badge {tone} {variant} tooltip={withTooltip ? tooltip : undefined} class="ml-2">Finished</Badge>
</div>
<Code {code} />

<h2 class="mt-10 text-lg font-medium">All of them</h2>
<div class="mt-4 grid gap-3 rounded border border-line p-6">
	{#each variants as v (v)}
		<div class="flex flex-wrap gap-2">
			{#each tones as t (t)}<Badge tone={t} variant={v}>{t}</Badge>{/each}
		</div>
	{/each}
</div>

<h2 class="mt-10 text-lg font-medium">A count</h2>
<p class="mt-4 text-fg-muted">
	<code>label</code> is read out in place of the number, which says little on its own.
</p>
<div class="mt-4 rounded border border-line p-6 text-sm">
	Applications
	<Badge tone="error" variant="solid" label="2 need attention" class="ml-1">2</Badge>
</div>
<Code code={countCode} />

<h2 class="mt-10 text-lg font-medium">Tags</h2>
<div class="mt-4 flex flex-wrap gap-2 rounded border border-line p-6">
	{#each ['Svelte', 'TypeScript', 'Go', 'PostgreSQL'] as skill (skill)}
		<Badge variant="outlined" class="px-3 py-1 text-sm">{skill}</Badge>
	{/each}
</div>
<Code code={tagsCode} />

<h2 class="mt-10 text-lg font-medium">Good to know</h2>
<ul class="mt-4 list-disc space-y-2 pl-5 text-fg-muted">
	<li>
		The tones are statuses, so the theme can choose their colours. For other colours, such as one
		per category, give your own in <code>class</code>: they take the place of the tone's.
	</li>
	<li>
		With <code>tooltip</code> the badge is a button, so the keyboard can reach it, with an ⓘ that shows
		there is more. The text is also read out with the badge.
	</li>
	<li>Not for anything you click to choose: that is SegmentedControl's <code>chips</code>.</li>
	<li>Its corners are the theme's <code>--ui-radius-badge</code>, the icon buttons' by default.</li>
</ul>
<Code code={ownCode} />
