<script lang="ts">
	import { resolve } from '$app/paths';
	import { Checkbox, Footer } from '#lib';
	import Code from '../../Code.svelte';

	const links = [
		{ href: resolve('/theme'), label: 'Theme' },
		{ href: resolve('/components'), label: 'Components' },
		{ href: 'https://github.com/msvens/mellow-ui', label: 'GitHub' }
	];
	let dense = $state(false);

	let code = $derived(`<Footer
	links={[
		{ href: '/theme', label: 'Theme' },
		{ href: '/components', label: 'Components' },
		{ href: 'https://github.com/msvens/mellow-ui', label: 'GitHub' }
	]}${dense ? '\n	dense' : ''}
/>`);
</script>

<svelte:head><title>Footer · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Footer</h1>
<p class="mt-4 text-fg-muted">A row of quiet links for the bottom of the page.</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4"><Checkbox label="dense" bind:checked={dense} /></div>
<div class="mt-4 rounded border border-line"><Footer {links} {dense} label="Example" /></div>
<Code {code} />
