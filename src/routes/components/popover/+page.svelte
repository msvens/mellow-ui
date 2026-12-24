<script lang="ts">
	import { Button, Popover } from '#lib';
	import Code from '../../Code.svelte';
	import Select from '../../Select.svelte';

	const aligns = ['start', 'end'] as const;
	const kinds = [
		{ name: 'Open tournaments', colour: 'bg-accent' },
		{ name: 'Junior', colour: 'bg-success' },
		{ name: 'Team', colour: 'bg-warning' }
	];
	const days = Array.from({ length: 14 }, (_, i) => i + 1);
	const eventsOn = (day: number) =>
		day % 3 === 0 ? ['Norra Open', 'Junior Cup', 'Team Round 4'] : [];

	let align = $state<'start' | 'end'>('end');
	let day = $state<number>();
	let cell = $state<HTMLElement>();
	let dayOpen = $state(false);

	function showDay(event: MouseEvent, chosen: number) {
		day = chosen;
		cell = (event.currentTarget as HTMLElement).parentElement ?? undefined;
		dayOpen = true;
	}

	let code = $derived(`<Popover label="Legend"${align === 'end' ? ' align="end"' : ''} class="w-48">
	{#snippet trigger(props)}
		<Button variant="outlined" compact {...props}>Legend</Button>
	{/snippet}
	…
</Popover>`);
	const anchorCode = `<button onclick={(event) => {
	cell = event.currentTarget.parentElement;
	open = true;
}}>3 more</button>

<Popover label={dayName} anchor={cell} bind:open>…</Popover>`;
</script>

<svelte:head><title>Popover · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Popover</h1>
<p class="mt-4 text-fg-muted">
	A panel at a button, or at any element, above everything else on the page. It closes on Escape, a
	click outside or when focus moves away. Focus goes into it, and Escape brings it back.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4">
	<Select label="align" options={aligns} bind:value={align} />
</div>
<div class="mt-4 flex justify-end rounded border border-line p-6">
	<Popover label="Legend" {align} class="w-48">
		{#snippet trigger(props)}
			<Button variant="outlined" compact {...props}>Legend</Button>
		{/snippet}
		<ul class="space-y-2">
			{#each kinds as kind (kind.name)}
				<li class="flex items-center gap-2">
					<span class="size-2.5 rounded-full {kind.colour}" aria-hidden="true"></span>
					{kind.name}
				</li>
			{/each}
		</ul>
	</Popover>
</div>
<Code {code} />

<h2 class="mt-10 text-lg font-medium">At an element elsewhere</h2>
<p class="mt-4 text-fg-muted">
	With <code>anchor</code> instead of a trigger, the page opens it, here from a day in a calendar. Clicks
	in the anchor don't close it.
</p>
<div class="mt-4 grid grid-cols-7 gap-1 rounded border border-line p-3 text-sm">
	{#each days as d (d)}
		<div class="flex h-16 flex-col rounded bg-surface-hover/50 p-1">
			<span class="text-xs text-fg-muted">{d}</span>
			{#if eventsOn(d).length}
				<button
					type="button"
					onclick={(event) => showDay(event, d)}
					class="mt-auto cursor-pointer truncate rounded text-left text-xs text-link hover:underline"
				>
					{eventsOn(d).length} events
				</button>
			{/if}
		</div>
	{/each}
</div>
<Popover label="Day {day}" anchor={cell} bind:open={dayOpen}>
	<p class="mb-2 font-semibold">Day {day}</p>
	<ul class="space-y-1">
		{#each eventsOn(day ?? 0) as name (name)}<li>{name}</li>{/each}
	</ul>
</Popover>
<Code code={anchorCode} />
