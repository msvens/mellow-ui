<script lang="ts">
	import { Button, Checkbox, ConfirmDialog, toast } from '#lib';
	import Code from '../../Code.svelte';
	import { tag } from '../../snippet.js';

	let open = $state(false);
	let danger = $state(true);
	let fail = $state(false);

	const remove = () =>
		new Promise<void>((resolve, reject) =>
			setTimeout(() => (fail ? reject(new Error('Offline')) : resolve()), 1200)
		).then(
			() => void toast.success('Album deleted'),
			(error) => {
				toast.error('Could not delete the album');
				throw error;
			}
		);

	let code = $derived(
		tag(
			'ConfirmDialog',
			{
				'bind:open': true,
				title: 'Delete the album?',
				confirmLabel: 'Delete',
				busyLabel: 'Deleting…',
				color: danger ? 'error' : undefined,
				onconfirm: '{remove}'
			},
			'\n\tThe photos themselves are kept.\n'
		)
	);
	const formCode = `<script lang="ts">
	import { enhance } from '$app/forms';
</${'script'}>

<ConfirmDialog
	bind:open
	title="Delete the post?"
	confirmLabel="Delete"
	color="error"
	action="?/delete"
	{enhance}
>
	It can't be undone.
	<input type="hidden" name="id" value={post.id} />
</ConfirmDialog>`;
	const ownCode = `<Dialog bind:open title="Rename">
	<form id="rename" method="POST" action="?/rename" use:enhance>
		<TextField label="Name" name="name" />
	</form>
	{#snippet actions()}
		<Button variant="text" onclick={() => (open = false)}>Cancel</Button>
		<Button type="submit" form="rename" color="primary">Save</Button>
	{/snippet}
</Dialog>`;
</script>

<svelte:head><title>ConfirmDialog · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">ConfirmDialog</h1>
<p class="mt-4 text-fg-muted">
	A question before an action. Confirm calls a function, or posts a real form to a SvelteKit form
	action. While it works, the buttons wait and the dialog stays open.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4">
	<Checkbox label="color: error" bind:checked={danger} />
	<Checkbox label="fails" bind:checked={fail} />
</div>
<div class="mt-4 rounded border border-line p-6">
	<Button variant="outlined" onclick={() => (open = true)}>Delete the album</Button>
	<ConfirmDialog
		bind:open
		title="Delete the album?"
		confirmLabel="Delete"
		busyLabel="Deleting…"
		color={danger ? 'error' : 'primary'}
		onconfirm={remove}
	>
		The photos themselves are kept.
	</ConfirmDialog>
</div>
<Code {code} />
<p class="mt-4 text-fg-muted">
	If <code>onconfirm</code> fails, the dialog stays open and the error goes to the console. Tell the visitor
	inside it, as this one does with a toast.
</p>

<h2 class="mt-10 text-lg font-medium">With a form action</h2>
<p class="mt-4 text-fg-muted">
	With <code>action</code>, confirm posts a form, and inputs inside are posted with it. The library
	can't import SvelteKit's <code>enhance</code>, so pass it in to post without a reload. It then
	closes once the action succeeds, and stays open after a failure. This site has no server, so there
	is no live example.
</p>
<Code code={formCode} />

<h2 class="mt-10 text-lg font-medium">More than a question</h2>
<p class="mt-4 text-fg-muted">
	For a dialog with fields, use Dialog with a form inside, and a submit button in
	<code>actions</code> tied to it by <code>form</code>.
</p>
<Code code={ownCode} />
