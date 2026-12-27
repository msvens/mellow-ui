<script lang="ts">
	import { Button, Checkbox, Select, TextField, type SelectOption } from '#lib';
	import Code from '../../Code.svelte';
	import { tag } from '../../snippet.js';
	import { players } from '../table/players.js';

	const districts: SelectOption<string>[] = [
		{ value: 'all', label: 'All districts' },
		{ value: 'norra', label: 'Norra', group: 'North' },
		{ value: 'ovre', label: 'Övre', group: 'North' },
		{ value: 'stockholm', label: 'Stockholm', group: 'Middle', subtitle: 'Most clubs' },
		{ value: 'uppland', label: 'Uppland', group: 'Middle' },
		{ value: 'orebro', label: 'Örebro', group: 'Middle', disabled: true },
		{ value: 'skane', label: 'Skåne', group: 'South' },
		{ value: 'smaland', label: 'Småland', group: 'South' }
	];

	// Long enough for a search to be useful.
	const clubs: SelectOption<number>[] = Array.from({ length: 1000 }, (_, i) => ({
		value: i,
		label: `${players[i % players.length].name.split(' ')[1]} Chess Club ${i + 1}`,
		subtitle: players[(i * 5) % players.length].club
	}));

	const years = Array.from({ length: 30 }, (_, i) => ({ value: 2026 - i, label: `${2026 - i}` }));

	let district = $state('all');
	let club = $state<number>();
	let picked = $state(['norra', 'skane']);
	let year = $state(2026);

	let compact = $state(false);
	let disabled = $state(false);
	let shadow = $state(false);
	let hint = $state(false);
	let error = $state(false);

	let code = $derived(
		tag('Select', {
			label: 'District',
			options: '{districts}',
			'bind:value': true,
			hint: hint ? 'Where the club plays' : undefined,
			error: error ? 'Choose a district' : undefined,
			compact,
			disabled
		})
	);

	const optionsCode = `const districts = [
	{ value: 'all', label: 'All districts' },
	{ value: 'norra', label: 'Norra', group: 'North' },
	{ value: 'stockholm', label: 'Stockholm', group: 'Middle', subtitle: 'Most clubs' },
	{ value: 'orebro', label: 'Örebro', group: 'Middle', disabled: true }
];`;
</script>

<svelte:head><title>Select · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Select</h1>
<p class="mt-4 text-fg-muted">
	A dropdown. From the keyboard: arrows, Home, End and Enter, or type the first letters of an
	option.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4">
	<Checkbox label="compact" bind:checked={compact} />
	<Checkbox label="disabled" bind:checked={disabled} />
	<Checkbox label="shadow" bind:checked={shadow} />
	<Checkbox label="hint" bind:checked={hint} />
	<Checkbox label="error" bind:checked={error} />
</div>
<div class="mt-4 rounded border border-line p-6">
	<Select
		label="District"
		options={districts}
		bind:value={district}
		hint={hint ? 'Where the club plays' : undefined}
		error={error ? 'Choose a district' : undefined}
		{compact}
		{disabled}
		class={shadow ? 'max-w-xs [--ui-dropdown-shadow:var(--shadow-lg)]' : 'max-w-xs'}
	/>
	<p class="mt-4 text-sm text-fg-muted">value: <code>{district}</code></p>
</div>
<Code {code} />
{#if shadow}
	<p class="mt-4 text-fg-muted">
		The shadow is a theme setting, for all dropdowns and date pickers in the app:
	</p>
	<Code code={`:root {\n	--ui-dropdown-shadow: var(--shadow-lg);\n}`} />
{/if}
<p class="mt-4 text-fg-muted">
	Options can have a heading, a second line, or be disabled. Headings and second lines are optional.
</p>
<Code code={optionsCode} />

<h2 class="mt-10 text-lg font-medium">With search</h2>
<p class="mt-4 text-fg-muted">
	For long lists. This one has 1,000 clubs. It searches the second line too.
</p>
<div class="mt-4 rounded border border-line p-6">
	<Select
		label="Club"
		options={clubs}
		bind:value={club}
		search
		placeholder="Choose a club"
		class="max-w-xs"
	/>
</div>
<Code
	code={tag('Select', {
		label: 'Club',
		options: '{clubs}',
		'bind:value': true,
		search: true,
		placeholder: 'Choose a club'
	})}
/>

<h2 class="mt-10 text-lg font-medium">Several at once</h2>
<p class="mt-4 text-fg-muted">
	With <code>multiple</code> the value is an array, and the list stays open. It also works with
	<code>search</code>.
</p>
<div class="mt-4 rounded border border-line p-6">
	<Select
		label="Districts"
		options={districts.slice(1)}
		bind:value={picked}
		multiple
		placeholder="None"
		class="max-w-xs"
	/>
	<p class="mt-4 text-sm text-fg-muted">value: <code>{JSON.stringify(picked)}</code></p>
</div>
<Code
	code={tag('Select', {
		label: 'Districts',
		options: '{districts}',
		'bind:value': true,
		multiple: true
	})}
/>

<h2 class="mt-10 text-lg font-medium">Beside other fields</h2>
<form
	class="mt-4 flex flex-wrap items-end gap-3 rounded border border-line p-6"
	onsubmit={(event) => event.preventDefault()}
>
	<TextField label="Name" name="name" class="max-w-40" autocomplete="off" />
	<Select label="Year" name="year" options={years} bind:value={year} class="max-w-24" />
	<Button type="submit" color="primary">Search</Button>
</form>
<ul class="mt-4 list-disc space-y-2 pl-5 text-sm text-fg-muted">
	<li>
		It fills its container. <code>class="w-auto"</code> makes it as wide as its content, e.g. in a row
		of filters.
	</li>
	<li>
		<code>value</code> may be <code>null</code> for nothing chosen. Without a <code>label</code> or
		<code>aria-label</code>, the placeholder names the list.
	</li>
	<li>
		An option's <code>title</code> shows on hover, e.g. the whole of a long name. Any
		<code>labels</code> left out keep their English default.
	</li>
</ul>
