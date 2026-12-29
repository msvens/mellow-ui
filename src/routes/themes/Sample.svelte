<script lang="ts">
	import { Cog6Tooth, Heart, Trash } from 'svelte-hero-icons';
	import {
		Badge,
		Button,
		Card,
		Checkbox,
		Collapsible,
		ConfirmDialog,
		DatePicker,
		IconButton,
		Link,
		Notice,
		PhotoCarousel,
		Popover,
		RadioGroup,
		SegmentedControl,
		Slider,
		Select,
		Table,
		Tabs,
		TextField,
		Toggle
	} from '#lib';
	import { resolve } from '$app/paths';
	import { photos } from '../photos/photos.js';

	/** One theme's column. Everything inside takes the theme, dialogs and menus included. */
	let { theme, name, about }: { theme: string; name: string; about: string } = $props();

	let text = $state('');
	let club = $state('norra');
	let date = $state('2026-12-21');
	let remember = $state(true);
	let notify = $state(false);
	let volume = $state(60);
	let order = $state('new');
	let open = $state(false);
	let tab = $state('games');
	let size = $state('m');
	let sort = $state('rating');
	let match = $state(false);

	const clubs = [
		{ value: 'norra', label: 'Norra' },
		{ value: 'sk', label: 'SK Rockaden' },
		{ value: 'wasa', label: 'Wasa' }
	];
	const players = [
		{ id: 1, name: 'Anna', club: 'Norra', rating: 2104 },
		{ id: 2, name: 'Erik', club: 'Wasa', rating: 1987 },
		{ id: 3, name: 'Sara', club: 'Norra', rating: 1850 }
	];
	// Somewhere real to go: the photos' own anchors are on their own pages.
	const shown = photos
		.slice(0, 8)
		.map((p) => ({ ...p, href: resolve('/components/photo-carousel') }));
</script>

<section data-ui-theme={theme} class="rounded-(--ui-radius-box) bg-surface bg-page p-5 text-fg">
	<h2 class="text-lg font-medium">{name}</h2>
	<p class="mt-1 text-sm text-fg-muted">{about}</p>

	<div class="mt-5 flex flex-wrap items-center gap-2">
		<Button color="primary">Save</Button>
		<Button variant="outlined">Cancel</Button>
		<Button variant="text">Skip</Button>
		<Button color="error" compact>Delete</Button>
	</div>
	<div class="mt-3 flex items-center gap-1">
		<IconButton icon={Heart} title="Like" />
		<IconButton icon={Cog6Tooth} title="Settings" />
		<IconButton icon={Trash} title="Delete" size="small" />
		<span class="ml-2 text-sm">Read <Link href={resolve('/theme')}>the rules</Link></span>
	</div>

	<Tabs
		label="History"
		items={[
			{ value: 'games', label: 'Games' },
			{ value: 'rating', label: 'Rating' },
			{ value: 'opponents', label: 'Opponents' }
		]}
		bind:value={tab}
		compact
		class="mt-5"
	/>

	<div class="mt-5 grid gap-3">
		<TextField label="Name" placeholder="Your name" bind:value={text} hint="As on your licence" />
		<div class="grid grid-cols-2 gap-3">
			<Select label="Club" options={clubs} bind:value={club} />
			<DatePicker label="Date" bind:value={date} />
		</div>
	</div>

	<div class="mt-5 flex flex-wrap gap-x-6 gap-y-3">
		<div class="grid gap-2">
			<SegmentedControl
				label="Text size"
				options={[
					{ value: 's', label: 'Small' },
					{ value: 'm', label: 'Medium' },
					{ value: 'l', label: 'Large' }
				]}
				bind:value={size}
			/>
			<SegmentedControl
				label="Sort by"
				variant="chips"
				options={[
					{ value: 'rating', label: 'Rating' },
					{ value: 'name', label: 'Name' },
					{ value: 'club', label: 'Club' }
				]}
				bind:value={sort}
			/>
			<Checkbox label="Remember me" bind:checked={remember} />
			<Toggle label="Notify me" bind:checked={notify} />
			<Slider
				aria-label="Volume"
				bind:value={volume}
				valueText={(value) => `${value}%`}
				class="w-40"
			/>
		</div>
		<RadioGroup
			label="Order"
			options={[
				{ value: 'new', label: 'Newest' },
				{ value: 'old', label: 'Oldest' }
			]}
			bind:value={order}
		/>
	</div>

	<div class="mt-5 grid gap-2">
		<Notice>The results are on <Link href={resolve('/theme')}>the organiser's site</Link>.</Notice>
		<Notice tone="error">Couldn't load the results.</Notice>
	</div>

	<Card class="mt-5 flex flex-wrap items-center gap-2">
		<span class="mr-auto text-sm font-medium">Spring Cup</span>
		<Badge tone="success">Finished</Badge>
		<Badge tone="error" variant="solid" label="2 need attention">2</Badge>
		<Badge variant="outlined">Juniors</Badge>
	</Card>

	<Table
		class="mt-5"
		data={players}
		getRowKey={(p) => p.id}
		empty="No players"
		density="compact"
		columns={[
			{ id: 'name', header: 'Name', accessor: 'name', sortValue: (p) => p.name },
			{ id: 'club', header: 'Club', accessor: 'club' },
			{
				id: 'rating',
				header: 'Rating',
				accessor: 'rating',
				align: 'right',
				sortValue: (p) => p.rating,
				firstSort: 'desc'
			}
		]}
	/>

	<PhotoCarousel
		photos={shown}
		empty="No photos"
		variant="full"
		cardSize={110}
		phoneCardSize={110}
		speed={0}
		class="mt-5"
	/>

	<Collapsible bind:open={match} class="mt-3">
		{#snippet summary()}
			<span class="font-medium">Norra – Wasa</span><span class="ml-auto">3–1</span>
		{/snippet}
		<p class="px-3 py-2 text-sm text-fg-muted">Four boards, played on 12 January.</p>
	</Collapsible>

	<div class="mt-2 flex flex-wrap gap-2">
		<Button variant="outlined" onclick={() => (open = true)}>Open a dialog</Button>
		<Popover label="Legend" class="w-44">
			{#snippet trigger(props)}<Button variant="outlined" {...props}>Legend</Button>{/snippet}
			<p class="text-sm">Blue: open tournaments</p>
			<p class="mt-1 text-sm">Green: junior</p>
		</Popover>
	</div>
	<ConfirmDialog bind:open title="Delete album?" confirmLabel="Delete" color="error">
		The photos themselves are kept.
	</ConfirmDialog>
</section>
