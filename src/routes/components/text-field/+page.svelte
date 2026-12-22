<script lang="ts">
	import { Button, Checkbox, RadioGroup, TextField, Toggle } from '#lib';
	import Code from '../../Code.svelte';
	import Select from '../../Select.svelte';
	import { tag } from '../../snippet.js';

	const types = ['text', 'email', 'password', 'number', 'date', 'search'] as const;

	let type = $state<(typeof types)[number]>('text');
	let value = $state<string | number>('');
	let hint = $state(true);
	let error = $state(false);
	let compact = $state(false);
	let disabled = $state(false);

	let find = $state('');
	let found = $state('');
	let notes = $state('');

	let code = $derived(
		tag('TextField', {
			label: 'Name',
			type: type === 'text' ? undefined : type,
			'bind:value': true,
			hint: hint ? 'As it should appear' : undefined,
			error: error ? 'Enter a name' : undefined,
			compact,
			disabled
		})
	);

	const actionCode = `<form onsubmit={search}>
	<TextField label="Find a player" type="search" bind:value={find}>
		{#snippet action()}
			<Button type="submit" variant="outlined" compact>Search</Button>
		{/snippet}
	</TextField>
</form>`;

	const zoomCode = `import { preventFieldZoom } from '@msvens/mellow-ui';

onMount(preventFieldZoom); // once, in the root layout`;
</script>

<svelte:head><title>TextField · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">TextField</h1>
<p class="mt-4 text-fg-muted">
	Any kind of text. Attributes such as <code>name</code>, <code>required</code> and
	<code>maxlength</code> go to the browser's own field.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap items-center gap-4">
	<Select
		label="type"
		options={types}
		bind:value={
			() => type,
			(next) => {
				type = next;
				value = '';
			}
		}
	/>
	<Checkbox label="hint" bind:checked={hint} />
	<Checkbox label="error" bind:checked={error} />
	<Checkbox label="compact" bind:checked={compact} />
	<Checkbox label="disabled" bind:checked={disabled} />
</div>
<div class="mt-4 rounded border border-line p-6">
	<TextField
		label="Name"
		{type}
		bind:value
		hint={hint ? 'As it should appear' : undefined}
		error={error ? 'Enter a name' : undefined}
		{compact}
		{disabled}
		class="max-w-sm"
	/>
</div>
<Code {code} />

<h2 class="mt-10 text-lg font-medium">With a button</h2>
<p class="mt-4 text-fg-muted">
	The button gets the field's height. In a form, Enter does the same as the button. A search field
	has its own clear button, and Escape clears it too.
</p>
<form
	class="mt-4 rounded border border-line p-6"
	onsubmit={(event) => {
		event.preventDefault();
		found = find;
	}}
>
	<TextField label="Find a player" type="search" bind:value={find} class="max-w-sm">
		{#snippet action()}
			<Button type="submit" variant="outlined" compact>Search</Button>
		{/snippet}
	</TextField>
	<p class="mt-4 text-sm text-fg-muted" aria-live="polite">
		{found ? `You searched for “${found}”.` : 'Nothing searched for yet.'}
	</p>
</form>
<Code code={actionCode} />

<h2 class="mt-10 text-lg font-medium">Several lines</h2>
<div class="mt-4 rounded border border-line p-6">
	<TextField label="Notes" rows={4} bind:value={notes} hint="{notes.length} characters" />
</div>
<Code code={tag('TextField', { label: 'Notes', rows: '{4}', 'bind:value': true })} />
<p class="mt-4 text-sm text-fg-muted">
	It can be made taller by dragging its corner. <code>resize="none"</code> turns that off.
</p>

<h2 class="mt-10 text-lg font-medium">All the form fields together</h2>
<form
	class="mt-4 grid gap-5 rounded border border-line p-6"
	onsubmit={(event) => event.preventDefault()}
>
	<div class="grid gap-5 sm:grid-cols-2">
		<TextField label="First name" name="first" autocomplete="off" />
		<TextField label="Email" name="email" type="email" autocomplete="off" hint="Never shown" />
	</div>
	<TextField label="About you" name="about" rows={3} />
	<RadioGroup
		label="Size"
		name="size"
		direction="row"
		value="m"
		options={[
			{ value: 's', label: 'Small' },
			{ value: 'm', label: 'Medium' },
			{ value: 'l', label: 'Large' }
		]}
	/>
	<div class="flex flex-wrap gap-x-6 gap-y-3">
		<Checkbox label="Send me news" name="news" checked />
		<Toggle label="Public profile" name="public" checked />
	</div>
	<div><Button type="submit" color="primary" compact>Save</Button></div>
</form>

<h2 class="mt-10 text-lg font-medium">Text size on phones</h2>
<p class="mt-4 text-fg-muted">
	12px on phones and 14px from 768px up. iPhones zoom into a field with text under 16px, which this
	stops:
</p>
<Code code={zoomCode} />
<p class="mt-4 text-fg-muted">To change the size, for the whole app or inside one element:</p>
<Code code={`:root {\n	--ui-field-text-phone: 1rem;\n}`} />
