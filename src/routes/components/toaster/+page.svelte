<script lang="ts">
	import { Button, Dialog, TextField, toast } from '#lib';
	import Code from '../../Code.svelte';

	let open = $state(false);
	let name = $state('Summer');

	const useCode = `import { toast } from '@msvens/mellow-ui';

toast.success('Album saved');
toast.info('Two photos were already there');
toast.warning('The album is almost full');
toast.error('Failed to save the album');`;

	const stayCode = `const id = toast.info('Importing photos…', { duration: 0 });
// later
toast.dismiss(id);`;

	let importing = $state<number>();

	function toggleImport() {
		if (importing === undefined) {
			importing = toast.info('Importing photos…', { duration: 0 });
		} else {
			toast.dismiss(importing);
			importing = undefined;
			toast.success('12 photos imported');
		}
	}
</script>

<svelte:head><title>Toaster · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Toaster</h1>
<p class="mt-4 text-fg-muted">
	Short messages in the corner, about something that just happened. They close by themselves after
	six seconds, but not while the mouse is on one.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-3 rounded border border-line p-6">
	<Button onclick={() => toast.success('Album saved')}>success</Button>
	<Button onclick={() => toast.info('Two photos were already there')}>info</Button>
	<Button onclick={() => toast.warning('The album is almost full')}>warning</Button>
	<Button
		onclick={() =>
			toast.error(
				'Failed to save the album: the server did not answer in time. Check your connection and try again.'
			)}
	>
		error
	</Button>
</div>
<p class="mt-4 text-fg-muted">Put one <code>Toaster</code> in the root layout:</p>
<Code code="<Toaster />" />
<p class="mt-4 text-fg-muted">Then call <code>toast</code> from anywhere:</p>
<Code code={useCode} />

<h2 class="mt-10 text-lg font-medium">Until it is done</h2>
<p class="mt-4 text-fg-muted">
	With <code>duration: 0</code> a message stays until it is closed.
</p>
<div class="mt-4 rounded border border-line p-6">
	<Button onclick={toggleImport}>{importing === undefined ? 'Start import' : 'Finish'}</Button>
</div>
<Code code={stayCode} />

<h2 class="mt-10 text-lg font-medium">With a dialog</h2>
<p class="mt-4 text-fg-muted">
	Messages are on top of an open <code>Dialog</code>, and can be closed.
</p>
<div class="mt-4 rounded border border-line p-6">
	<Button onclick={() => (open = true)}>Edit album</Button>
</div>

<Dialog
	bind:open
	title="Edit album"
	onsubmit={() => {
		toast.success(`Saved as ${name}`);
		open = false;
	}}
>
	<TextField label="Name" bind:value={name} required />
	{#snippet actions()}
		<Button variant="text" compact onclick={() => toast.error('Failed to save the album')}>
			Fail
		</Button>
		<Button type="submit" color="primary" compact>Save</Button>
	{/snippet}
</Dialog>
