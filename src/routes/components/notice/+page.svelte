<script lang="ts">
	import { resolve } from '$app/paths';
	import { Checkbox, Link, Notice, type NoticeTone, type NoticeVariant } from '#lib';
	import Code from '../../Code.svelte';
	import Select from '../../Select.svelte';
	import { tag } from '../../snippet.js';

	const tones = ['info', 'success', 'warning', 'error', 'muted'] as const;
	const variants = ['box', 'line'] as const;

	let variant = $state<NoticeVariant>('box');
	let tone = $state<NoticeTone>('info');
	let icon = $state(true);

	let code = $derived(
		tag(
			'Notice',
			{
				variant: variant === 'line' ? 'line' : undefined,
				tone,
				icon: icon ? undefined : '{false}'
			},
			'The results are being checked.'
		)
	);
	const linkCode = `<Notice>
	The results are on <Link href={url} underline="always">the organiser's site</Link>.
</Notice>`;
	const liveCode = `{#if failed}
	<Notice tone="error" live>The message could not be sent. Try again.</Notice>
{/if}`;
</script>

<svelte:head><title>Notice · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Notice</h1>
<p class="mt-4 text-fg-muted">
	A message in the page: a box that stands out, or a quiet line for loading, empty and error states.
	The box has the tone's icon as well as its colour.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4">
	<Select label="variant" options={variants} bind:value={variant} />
	<Select label="tone" options={tones} bind:value={tone} />
	<Checkbox label="icon" bind:checked={icon} disabled={variant === 'line'} />
</div>
<div class="mt-4 rounded border border-line p-6">
	<Notice {variant} {tone} {icon}>The results are being checked.</Notice>
</div>
<Code {code} />

<h2 class="mt-10 text-lg font-medium">Every tone</h2>
<div class="mt-4 grid gap-3">
	{#each tones as tone (tone)}
		<Notice {tone}><code>{tone}</code>: the results are being checked.</Notice>
	{/each}
</div>

<h2 class="mt-10 text-lg font-medium">With a link</h2>
<div class="mt-4">
	<Notice>
		The results are on <Link href={resolve('/components/link')} underline="always">
			the organiser's site
		</Link>.
	</Notice>
</div>
<Code code={linkCode} />

<h2 class="mt-10 text-lg font-medium">Read out</h2>
<p class="mt-4 text-fg-muted">
	With <code>live</code>, screen readers read it when it appears: an error at once, anything else
	when they are done. A notice that is there when the page opens doesn't need it.
</p>
<Code code={liveCode} />

<h2 class="mt-10 text-lg font-medium">In a table</h2>
<p class="mt-4 text-fg-muted">
	<code>Table</code> takes <code>loading</code> and <code>error</code> and shows them as a line. See
	<Link href={resolve('/components/table')}>Table</Link>.
</p>
