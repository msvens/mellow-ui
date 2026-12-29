<script lang="ts">
	import Code from '../Code.svelte';
	import Sample from './Sample.svelte';

	const themes = [
		{ theme: 'mellow', name: 'Mellow', about: 'The default. Plain and calm.' },
		{
			theme: 'crisp',
			name: 'Crisp',
			about: 'Black and white, with colour only where it means something.'
		},
		{ theme: 'soft', name: 'Soft', about: 'Rounded, warm and roomy.' },
		{ theme: 'brutal', name: 'Brutal', about: 'Thick lines, hard shadows, a loud accent.' },
		{
			theme: 'glass',
			name: 'Glass',
			about: 'Frosted, see-through panels and cards with a light edge. Best over photos or colour.'
		},
		{
			theme: 'expressive',
			name: 'Expressive',
			about: 'Springy motion, shapes that change with what is chosen, Material’s purple.'
		}
	];

	const css = `@import 'tailwindcss';
@import '@msvens/mellow-ui/theme.css';
@import '@msvens/mellow-ui/themes/crisp.css';
@import '@fontsource-variable/geist'; /* the theme's font */`;
	const html = `<html lang="en" data-ui-theme="crisp">`;
</script>

<svelte:head><title>Themes · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Themes</h1>
<p class="mt-4 text-fg-muted">
	The same components in each theme, in light or dark as chosen at the top. A theme changes corners,
	lines, shadows, spacing, font and colours. The switcher at the top puts the whole site in one.
</p>

<div class="mt-8 grid gap-6 md:grid-cols-2">
	{#each themes as t (t.theme)}
		<Sample {...t} />
	{/each}
</div>

<h2 class="mt-12 text-lg font-medium">Using a theme</h2>
<p class="mt-4 text-fg-muted">
	Import it after <code>theme.css</code>, with its font, and name it on <code>&lt;html&gt;</code>
	in <code>app.html</code>. Mellow needs neither. Your own
	<code>--ui-*</code> values still win.
</p>
<Code code={css} />
<Code code={html} />
