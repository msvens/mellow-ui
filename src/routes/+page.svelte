<script lang="ts">
	import { resolve } from '$app/paths';
	import { Link } from '#lib';
</script>

<svelte:head>
	<title>mellow-ui</title>
</svelte:head>

<h1 class="text-2xl font-light tracking-wide">mellow-ui</h1>
<p class="mt-4 text-fg-muted">
	Svelte 5 and Tailwind 4 UI components for the msvens apps. Every <Link
		href={resolve('/components')}
	>
		component
	</Link> has a page with live settings and the code for them, and the <Link
		href={resolve('/theme')}
	>
		theme
	</Link> page shows the colours.
</p>
<p class="mt-4 text-fg-muted">
	How to install it is on <Link href="https://github.com/msvens/mellow-ui">GitHub</Link>.
</p>
