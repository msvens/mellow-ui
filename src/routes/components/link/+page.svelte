<script lang="ts">
	import { resolve } from '$app/paths';
	import { Link, type LinkColor, type LinkUnderline } from '#lib';
	import Code from '../../Code.svelte';
	import Select from '../../Select.svelte';
	import { tag } from '../../snippet.js';

	const colors = ['link', 'fg', 'muted', 'inherit'] as const;
	const underlines = ['hover', 'always', 'never'] as const;

	let color = $state<LinkColor>('link');
	let underline = $state<LinkUnderline>('hover');
	let more = $state(false);

	let code = $derived(tag('Link', { href: '/theme', color, underline }, 'the theme'));
	const buttonCode = `<Link onclick={() => (more = !more)} aria-expanded={more}>
	{more ? 'Show less' : 'Show more'}
</Link>`;
</script>

<svelte:head><title>Link · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Link</h1>
<p class="mt-4 text-fg-muted">
	A plain anchor with the theme's colours. External links open in the same tab unless you pass
	<code>target</code>.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4">
	<Select label="color" options={colors} bind:value={color} />
	<Select label="underline" options={underlines} bind:value={underline} />
</div>
<p class="mt-4 rounded border border-line p-6">
	Read about <Link href={resolve('/theme')} {color} {underline}>the theme</Link> first.
</p>
<Code {code} />

<h2 class="mt-10 text-lg font-medium">Colours</h2>
<div class="mt-4 flex gap-6">
	{#each colors as color (color)}
		<Link href={resolve('/components/link')} {color}>{color}</Link>
	{/each}
</div>
<p class="mt-4 text-sm text-fg-muted">
	<code>inherit</code> takes the colour of the text around it, as in
	<span class="text-fg-muted">
		a <Link href={resolve('/components/link')} color="inherit">muted</Link> line
	</span>.
</p>

<h2 class="mt-10 text-lg font-medium">Without href</h2>
<p class="mt-4 text-fg-muted">
	With <code>onclick</code> and no <code>href</code> it is a button that looks like a link, for an action
	in running text that doesn't go anywhere.
</p>
<p class="mt-4 rounded border border-line p-6">
	Two rounds are hidden.
	<Link onclick={() => (more = !more)} aria-expanded={more}>
		{more ? 'Show less' : 'Show more'}
	</Link>
</p>
<Code code={buttonCode} />
