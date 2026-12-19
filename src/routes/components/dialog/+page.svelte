<script lang="ts">
	import { Button, Checkbox, DatePicker, Dialog, Select, TextField, type DialogSize } from '#lib';
	import Code from '../../Code.svelte';
	import SettingSelect from '../../Select.svelte';

	const sizes = ['sm', 'md', 'lg', 'xl'] as const;
	const orders = [
		{ value: 'none', label: 'As added' },
		{ value: 'taken', label: 'Date taken' },
		{ value: 'name', label: 'Name' }
	];

	let size = $state<DialogSize>('md');
	let long = $state(false);
	let infoOpen = $state(false);

	let deleteOpen = $state(false);
	let answer = $state('');

	let editOpen = $state(false);
	let discardOpen = $state(false);
	let name = $state('Summer');
	let order = $state('none');
	let date = $state('2026-07-01');
	let saved = $state({ name: 'Summer', order: 'none', date: '2026-07-01' });
	let changed = $derived(name !== saved.name || order !== saved.order || date !== saved.date);

	function reset() {
		({ name, order, date } = saved);
		editOpen = discardOpen = false;
	}

	let code =
		$derived(`<Dialog bind:open title="About this album"${size === 'md' ? '' : ` size="${size}"`}>
	…
</Dialog>`);

	const confirmCode = `<Dialog bind:open title="Delete album" size="sm">
	The photos themselves are kept.

	{#snippet actions()}
		<Button variant="text" onclick={() => (open = false)}>Cancel</Button>
		<Button color="error" onclick={remove}>Delete</Button>
	{/snippet}
</Dialog>`;

	const formCode = `<Dialog
	{open}
	title="Edit album"
	onclose={() => (changed ? askFirst() : (open = false))}
	onsubmit={save}
>
	<TextField label="Name" bind:value={name} />

	{#snippet actions()}
		<Button variant="text" onclick={cancel}>Cancel</Button>
		<Button type="submit" color="primary">Save</Button>
	{/snippet}
</Dialog>`;
</script>

<svelte:head><title>Dialog · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Dialog</h1>
<p class="mt-4 text-fg-muted">
	A window on top of the page. It closes with Escape or a click beside it, and the page behind can't
	be used until then.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap items-center gap-4">
	<SettingSelect label="size" options={sizes} bind:value={size} />
	<Checkbox label="long content" bind:checked={long} />
</div>
<div class="mt-4 rounded border border-line p-6">
	<Button onclick={() => (infoOpen = true)}>Open</Button>
</div>
<Code {code} />

<Dialog bind:open={infoOpen} title="About this album" {size}>
	{#each Array.from({ length: long ? 20 : 1 }, (_, i) => i) as i (i)}
		<p class="mb-3">
			Forty photos from a summer by the sea. Without buttons of its own, a dialog gets a close
			button in the corner. Long content scrolls, while the title stays in place.
		</p>
	{/each}
</Dialog>

<h2 class="mt-10 text-lg font-medium">Asking a question</h2>
<div class="mt-4 rounded border border-line p-6">
	<Button color="error" variant="outlined" onclick={() => (deleteOpen = true)}>Delete album</Button>
	<p class="mt-4 text-sm text-fg-muted" aria-live="polite">{answer || 'Not answered yet.'}</p>
</div>
<Code code={confirmCode} />

<Dialog bind:open={deleteOpen} title="Delete album" size="sm">
	The photos themselves are kept.
	{#snippet actions()}
		<Button variant="text" compact onclick={() => (deleteOpen = false)}>Cancel</Button>
		<Button
			color="error"
			compact
			onclick={() => {
				answer = 'You chose to delete it.';
				deleteOpen = false;
			}}
		>
			Delete
		</Button>
	{/snippet}
</Dialog>

<h2 class="mt-10 text-lg font-medium">With a form</h2>
<p class="mt-4 text-fg-muted">
	With <code>onsubmit</code>, Enter saves. With <code>onclose</code>, the app decides what closing
	does: change something here, then press Escape.
</p>
<div class="mt-4 rounded border border-line p-6">
	<Button onclick={() => (editOpen = true)}>Edit album</Button>
	<p class="mt-4 text-sm text-fg-muted">
		saved: <code class="break-all">{JSON.stringify(saved)}</code>
	</p>
</div>
<Code code={formCode} />

<Dialog
	open={editOpen}
	title="Edit album"
	onclose={() => {
		if (changed) discardOpen = true;
		else editOpen = false;
	}}
	onsubmit={() => {
		saved = { name, order, date };
		editOpen = false;
	}}
>
	<div class="grid gap-4">
		<TextField label="Name" bind:value={name} required />
		<Select label="Sort by" options={orders} bind:value={order} />
		<DatePicker label="From" bind:value={date} />
	</div>
	{#snippet actions()}
		<Button variant="text" compact onclick={reset}>Cancel</Button>
		<Button type="submit" color="primary" compact>Save</Button>
	{/snippet}
</Dialog>

<Dialog bind:open={discardOpen} title="Discard your changes?" size="sm">
	What you changed in the album has not been saved.
	{#snippet actions()}
		<Button variant="text" compact onclick={() => (discardOpen = false)}>Keep editing</Button>
		<Button color="error" compact onclick={reset}>Discard</Button>
	{/snippet}
</Dialog>
