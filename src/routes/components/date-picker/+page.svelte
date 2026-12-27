<script lang="ts">
	import { Button, Checkbox, DatePicker, TextField } from '#lib';
	import Code from '../../Code.svelte';
	import Select from '../../Select.svelte';
	import { tag } from '../../snippet.js';

	const modes = ['date', 'month'] as const;
	const locales = ['en-GB', 'sv', 'de'] as const;

	let mode = $state<(typeof modes)[number]>('date');
	let locale = $state<(typeof locales)[number]>('en-GB');
	let clearable = $state(true);
	let compact = $state(false);
	let disabled = $state(false);
	let hint = $state(false);
	let error = $state(false);
	let value = $state('2026-12-19');

	let from = $state('2026-06-01');
	let to = $state('2026-08-31');

	let code = $derived(
		tag('DatePicker', {
			label: 'Date',
			'bind:value': true,
			mode: mode === 'month' ? mode : undefined,
			locale: locale === 'en-GB' ? undefined : locale,
			clearable,
			hint: hint ? 'The first day of the tournament' : undefined,
			error: error ? 'Choose a later date' : undefined,
			compact,
			disabled
		})
	);

	const rangeCode = `<DatePicker label="From" bind:value={from} max={to} />
<DatePicker label="To" bind:value={to} min={from} />`;
</script>

<svelte:head><title>DatePicker · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">DatePicker</h1>
<p class="mt-4 text-fg-muted">
	A day or a month. From the keyboard: arrows, Page Up and Page Down for months, and with Shift for
	years.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap items-center gap-4">
	<Select
		label="mode"
		options={modes}
		bind:value={
			() => mode,
			(next) => {
				mode = next;
				value = next === 'month' ? '2026-12' : '2026-12-19';
			}
		}
	/>
	<Select label="locale" options={locales} bind:value={locale} />
	<Checkbox label="clearable" bind:checked={clearable} />
	<Checkbox label="compact" bind:checked={compact} />
	<Checkbox label="disabled" bind:checked={disabled} />
	<Checkbox label="hint" bind:checked={hint} />
	<Checkbox label="error" bind:checked={error} />
</div>
<div class="mt-4 rounded border border-line p-6">
	<DatePicker
		label="Date"
		bind:value
		{mode}
		{locale}
		{clearable}
		hint={hint ? 'The first day of the tournament' : undefined}
		error={error ? 'Choose a later date' : undefined}
		{compact}
		{disabled}
		class="max-w-xs"
	/>
	<p class="mt-4 text-sm text-fg-muted">value: <code>{JSON.stringify(value)}</code></p>
</div>
<Code {code} />
<p class="mt-4 text-fg-muted">
	To go far, click the month at the top of the calendar. Set <code>locale</code> to the app's
	language, and translate the buttons with <code>labels</code>.
</p>

<h2 class="mt-10 text-lg font-medium">Earliest and latest</h2>
<div class="mt-4 grid gap-4 rounded border border-line p-6 sm:grid-cols-2">
	<DatePicker label="From" bind:value={from} max={to} />
	<DatePicker label="To" bind:value={to} min={from} />
</div>
<Code code={rangeCode} />

<h2 class="mt-10 text-lg font-medium">Beside other fields</h2>
<form
	class="mt-4 flex flex-wrap items-end gap-3 rounded border border-line p-6"
	onsubmit={(event) => event.preventDefault()}
>
	<TextField label="Name" name="name" class="max-w-40" autocomplete="off" />
	<DatePicker label="Born" name="born" class="max-w-40" />
	<Button type="submit" color="primary">Search</Button>
</form>
