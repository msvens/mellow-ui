<script lang="ts">
	import { SearchPicker } from '#lib';
	import Code from '../../Code.svelte';

	interface Player {
		id: number;
		name: string;
		club: string;
	}
	const everyone: Player[] = [
		{ id: 1, name: 'Anna Svensson', club: 'SK Norra' },
		{ id: 2, name: 'Anna Berg', club: 'Wasa SK' },
		{ id: 3, name: 'Annika Lund', club: 'Rockaden' },
		{ id: 4, name: 'Erik Andersson', club: 'SK Norra' },
		{ id: 5, name: 'Johan Annerstedt', club: 'Lunds ASK' }
	];

	let chosen = $state<Player>();
	let typedChoice = $state<Player>();
	let asked = $state(0);

	/** Slow on purpose, as a real search is. "fail" fails. Stops when a newer search aborts it. */
	async function findPlayers(text: string, { signal }: { signal: AbortSignal }) {
		asked++;
		await new Promise((resolve, reject) => {
			const timer = setTimeout(resolve, 600);
			signal.addEventListener('abort', () => {
				clearTimeout(timer);
				reject(signal.reason);
			});
		});
		if (text === 'fail') throw new Error('The search is down');
		return everyone.filter((p) => p.name.toLowerCase().includes(text.toLowerCase()));
	}

	const typeCode = `<SearchPicker
	label="Player"
	searchOn="input"
	search={(text, { signal }) => fetch(\`/api/players?q=\${text}\`, { signal }).then((r) => r.json())}
	…
/>`;
	const code = `<SearchPicker
	label="Player"
	placeholder="Name"
	search={(text) => findPlayers(text)}
	getKey={(p) => p.id}
	optionLabel={(p) => p.name}
	optionDetail={(p) => p.club}
	onselect={(p) => (chosen = p)}
	labels={{ noResults: 'No players found' }}
/>`;
</script>

<svelte:head><title>SearchPicker · mellow-ui</title></svelte:head>

<h1 class="text-2xl font-light tracking-wide">SearchPicker</h1>
<p class="mt-4 text-fg-muted">
	A field that searches when the visitor presses Enter or the button, then lists the results to
	choose one from: for searches too slow to run on every key. For a list the page already has, use
	<code>Select</code> with <code>search</code>.
</p>

<h2 class="mt-10 text-lg font-medium">Try it</h2>
<p class="mt-4 text-fg-muted">Try "ann", "zz" for nothing found, or "fail".</p>
<div class="mt-4 rounded border border-line p-6">
	<SearchPicker
		label="Player"
		placeholder="Name"
		hint="A first name, a surname, or both"
		search={findPlayers}
		getKey={(p) => p.id}
		optionLabel={(p) => p.name}
		optionDetail={(p) => p.club}
		onselect={(p) => (chosen = p)}
		labels={{ noResults: 'No players found' }}
		class="max-w-sm"
	/>
	<p class="mt-4 text-sm text-fg-muted">
		Chosen: <code>{chosen ? `${chosen.name} (${chosen.id})` : 'nobody'}</code>
	</p>
</div>
<Code {code} />

<h2 class="mt-10 text-lg font-medium">As you type</h2>
<p class="mt-4 text-fg-muted">
	With <code>searchOn="input"</code> it searches once the visitor pauses (<code>delay</code>, 300
	ms) from two characters (<code>minLength</code>), with no button. The last results stay until new
	ones come. A newer search aborts the <code>signal</code> of the one before: hand it to
	<code>fetch</code> so the request stops too.
</p>
<div class="mt-4 rounded border border-line p-6">
	<SearchPicker
		label="Player"
		placeholder="Name"
		searchOn="input"
		search={findPlayers}
		getKey={(p) => p.id}
		optionLabel={(p) => p.name}
		optionDetail={(p) => p.club}
		onselect={(p) => (typedChoice = p)}
		labels={{ noResults: 'No players found' }}
		class="max-w-sm"
	/>
	<p class="mt-4 text-sm text-fg-muted">
		Chosen: <code>{typedChoice ? typedChoice.name : 'nobody'}</code>. Searches started on this page:
		<code>{asked}</code>.
	</p>
</div>
<Code code={typeCode} />

<h2 class="mt-10 text-lg font-medium">Labels</h2>
<p class="mt-4 text-fg-muted">
	<code>labels</code> takes <code>search</code> (the button), <code>noResults</code> and
	<code>error</code>. Any left out stay in English.
</p>
