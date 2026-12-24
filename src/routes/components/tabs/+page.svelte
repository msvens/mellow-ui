<script lang="ts">
	import { resolve } from '$app/paths';
	import { Checkbox, Tabs } from '#lib';
	import Code from '../../Code.svelte';

	const items = [
		{ value: 'games', label: 'Games' },
		{ value: 'rating', label: 'Rating' },
		{ value: 'opponents', label: 'Opponents' },
		{ value: 'h2h', label: 'Head to head', disabled: true }
	];
	const rounds = Array.from({ length: 11 }, (_, i) => i + 1);
	const dateOf = (round: number) => `${round + 3} Jan`;

	let tab = $state('games');
	let round = $state(6);
	let compact = $state(false);

	let code = $derived(`<Tabs label="History" items={[
	{ value: 'games', label: 'Games' },
	{ value: 'rating', label: 'Rating' },
	…
]} bind:value={tab}${compact ? ' compact' : ''} />`);
	const roundCode = `<Tabs
	label="Rounds"
	items={rounds.map((r) => ({ value: r, label: \`Round \${r}\`, sublabel: dateOf(r) }))}
	bind:value={round}
	compact
/>`;
	const linkCode = `<Tabs
	label="Components"
	items={[
		{ value: 'tabs', label: 'Tabs', href: '/components/tabs' },
		{ value: 'table', label: 'Table', href: '/components/table' }
	]}
	value="tabs"
/>`;
</script>

<svelte:head><title>Tabs · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Tabs</h1>
<p class="mt-4 text-fg-muted">
	A strip with a line under the chosen tab. Tab reaches the chosen one and the arrow keys move
	along. What each tab shows is up to the page.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4"><Checkbox label="compact" bind:checked={compact} /></div>
<div class="mt-4 rounded border border-line p-6">
	<Tabs label="History" {items} bind:value={tab} {compact} />
	<p class="mt-4 text-sm text-fg-muted">value: <code>{tab}</code></p>
</div>
<Code {code} />

<h2 class="mt-10 text-lg font-medium">Many, with a second line</h2>
<p class="mt-4 text-fg-muted">
	When they don't fit, the strip scrolls sideways and keeps the chosen tab in the middle.
</p>
<div class="mt-4 rounded border border-line p-6">
	<Tabs
		label="Rounds"
		items={rounds.map((r) => ({ value: r, label: `Round ${r}`, sublabel: dateOf(r) }))}
		bind:value={round}
		compact
	/>
</div>
<Code code={roundCode} />

<h2 class="mt-10 text-lg font-medium">As links</h2>
<p class="mt-4 text-fg-muted">
	With <code>href</code> on the items they are links, for tabs that are pages. The current one is marked
	for screen readers too.
</p>
<div class="mt-4 rounded border border-line p-6">
	<Tabs
		label="Components"
		items={[
			{ value: 'tabs', label: 'Tabs', href: resolve('/components/tabs') },
			{ value: 'table', label: 'Table', href: resolve('/components/table') },
			{ value: 'select', label: 'Select', href: resolve('/components/select') }
		]}
		value="tabs"
	/>
</div>
<Code code={linkCode} />
