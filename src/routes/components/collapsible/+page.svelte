<script lang="ts">
	import { Collapsible, Table } from '#lib';
	import Code from '../../Code.svelte';

	const matches = [
		{ id: 1, home: 'Norra', away: 'Wasa', score: '3–1' },
		{ id: 2, home: 'Södra', away: 'Rockaden', score: '2–2' },
		{ id: 3, home: 'Lund', away: 'Malmö', score: '1½–2½' }
	];
	const boards = [1, 2, 3, 4].map((board) => ({ board, result: board % 2 ? '1–0' : '½–½' }));

	let single = $state(false);
	let openId = $state<number | null>(1);

	const code = `<Collapsible bind:open>
	{#snippet summary()}Norra – Wasa{/snippet}
	…
</Collapsible>`;
	const oneCode = `{#each matches as match (match.id)}
	<Collapsible
		bind:open={() => openId === match.id, (open) => (openId = open ? match.id : null)}
	>
		{#snippet summary()}
			<span class="font-medium">{match.home} – {match.away}</span>
			<span class="ml-auto">{match.score}</span>
		{/snippet}
		<Table … />
	</Collapsible>
{/each}`;
</script>

<svelte:head><title>Collapsible · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Collapsible</h1>
<p class="mt-4 text-fg-muted">
	A row that opens to show more. The summary is always there, on a button with a chevron.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 rounded border border-line p-6">
	<Collapsible bind:open={single}>
		{#snippet summary()}Norra – Wasa{/snippet}
		<p class="px-3 py-2 text-sm text-fg-muted">Four boards, played on 12 January.</p>
	</Collapsible>
	<p class="mt-4 text-sm text-fg-muted">open: <code>{single}</code></p>
</div>
<Code {code} />

<h2 class="mt-10 text-lg font-medium">One open at a time</h2>
<p class="mt-4 text-fg-muted">
	Keep which one is open in the page, and give each its own <code>open</code> from it.
</p>
<div class="mt-4 space-y-2 rounded border border-line p-6">
	{#each matches as match (match.id)}
		<Collapsible bind:open={() => openId === match.id, (open) => (openId = open ? match.id : null)}>
			{#snippet summary()}
				<span class="font-medium">{match.home} – {match.away}</span>
				<span class="ml-auto">{match.score}</span>
			{/snippet}
			<div class="border-t border-line bg-surface-hover/50 p-3">
				<Table
					data={boards}
					getRowKey={(b) => b.board}
					empty="No boards"
					density="compact"
					columns={[
						{ id: 'board', header: 'Board', accessor: 'board' },
						{ id: 'result', header: 'Result', accessor: 'result', align: 'right' }
					]}
				/>
			</div>
		</Collapsible>
	{/each}
</div>
<Code code={oneCode} />
