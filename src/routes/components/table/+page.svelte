<script lang="ts">
	import {
		Checkbox,
		Link,
		Table,
		type TableColumn,
		type TableDensity,
		type TablePhoneDensity
	} from '#lib';
	import Code from '../../Code.svelte';
	import Select from '../../Select.svelte';
	import { players, type Player } from './players.js';

	const densities = ['compact', 'normal', 'comfortable'] as const;
	const phoneDensities = ['compact', 'micro'] as const;

	let density = $state<TableDensity>('normal');
	let phoneDensity = $state<TablePhoneDensity>('compact');
	let striped = $state(true);
	let paging = $state(true);
	let empty = $state(false);
	let status = $state<'rows' | 'loading' | 'reloading' | 'error'>('rows');
	let clicked = $state<Player>();

	const columns: TableColumn<Player>[] = [
		{ id: 'rank', header: '#', accessor: 'id', align: 'right' },
		{
			id: 'name',
			header: 'Name',
			cell: nameCell,
			sortValue: (p) => p.name,
			compare: (a, b) => a.name.localeCompare(b.name, 'sv')
		},
		{ id: 'club', header: 'Club', accessor: 'club', sortValue: (p) => p.club },
		{ id: 'born', header: 'Born', accessor: 'born', hideOnPhone: true },
		{
			id: 'rating',
			header: 'Rating',
			accessor: 'rating',
			align: 'right',
			cellClass: 'tabular-nums',
			sortValue: (p) => p.rating,
			firstSort: 'desc'
		}
	];

	const rounds = Array.from({ length: 14 }, (_, i) => i + 1);
	const wideColumns: TableColumn<Player>[] = [
		{ id: 'name', header: 'Name', accessor: 'name', noWrap: true, sticky: 'left' },
		...rounds.map((round): TableColumn<Player> => ({
			id: `round-${round}`,
			header: `R${round}`,
			accessor: (p) => ['1', '½', '0'][(p.id * round) % 3],
			align: 'center'
		})),
		{ id: 'points', header: 'Points', accessor: 'points', align: 'right', sticky: 'right' }
	];

	let code = $derived(`<Table
	data={players}
	columns={[
		{ id: 'rank', header: '#', accessor: 'id', align: 'right' },
		{
			id: 'name',
			header: 'Name',
			cell: nameCell, // a snippet with a link
			sortValue: (p) => p.name,
			compare: (a, b) => a.name.localeCompare(b.name, 'sv')
		},
		{ id: 'club', header: 'Club', accessor: 'club', sortValue: (p) => p.club },
		{ id: 'born', header: 'Born', accessor: 'born', hideOnPhone: true },
		{
			id: 'rating',
			header: 'Rating',
			accessor: 'rating',
			align: 'right',
			sortValue: (p) => p.rating,
			firstSort: 'desc'
		}
	]}
	getRowKey={(p) => p.id}
	empty="No players"${status === 'loading' || status === 'reloading' ? '\n	loading="Loading players…"' : ''}${status === 'error' ? '\n	error="Could not load the players."' : ''}
	onRowClick={(p) => (clicked = p)}
	rowDivider={(p) => p.id === 3}
	density="${density}"
	phoneDensity="${phoneDensity}"${striped ? '' : '\n	striped={false}'}${paging ? '\n	pageSize={10}' : ''}
/>`);
</script>

{#snippet nameCell(player: Player)}
	<Link id="player-{player.id}" href="#player-{player.id}" color="fg" class="font-medium">
		{player.name}
	</Link>
{/snippet}

<svelte:head><title>Table · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">Table</h1>
<p class="mt-4 text-fg-muted">
	Click a header to sort, again to reverse, and a third time for the original order. Missing values
	always come last.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<div class="mt-4 flex flex-wrap gap-4">
	<Select label="density" options={densities} bind:value={density} />
	<Select label="phoneDensity" options={phoneDensities} bind:value={phoneDensity} />
	<Checkbox label="striped" bind:checked={striped} />
	<Checkbox label="paging" bind:checked={paging} />
	<Checkbox label="no rows" bind:checked={empty} />
	<Select label="status" options={['rows', 'loading', 'reloading', 'error']} bind:value={status} />
</div>
<Table
	data={empty || status === 'loading' ? [] : players}
	{columns}
	getRowKey={(p) => p.id}
	empty="No players"
	loading={status === 'loading' || status === 'reloading' ? 'Loading players…' : undefined}
	error={status === 'error' ? 'Could not load the players.' : undefined}
	label="Players"
	onRowClick={(p) => (clicked = p)}
	rowDivider={(p) => p.id === 3}
	pageSize={paging ? 10 : undefined}
	{density}
	{phoneDensity}
	{striped}
	class="mt-4"
/>
<p class="mt-4 text-sm text-fg-muted" aria-live="polite">
	{clicked ? `You clicked ${clicked.name}.` : 'Click a row, or the name in it.'} The line under the third
	row is a <code>rowDivider</code>. It goes away when you sort.
</p>
<Code {code} />

<h2 class="mt-10 text-lg font-medium">Wide tables</h2>
<p class="mt-4 text-fg-muted">
	A table that doesn't fit scrolls on its own. Columns with <code>sticky</code> stay in view, and
	columns with <code>hideBelow: 'sm'</code> or <code>'md'</code> are left out on narrow screens.
	<code>getRowKey</code> also gets the row's place in <code>data</code>, for rows without an id.
</p>
<Table
	data={players.slice(0, 8)}
	columns={wideColumns}
	getRowKey={(p) => p.id}
	empty="No players"
	label="Results by round"
	class="mt-4"
/>
