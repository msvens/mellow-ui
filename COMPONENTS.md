# Components

Everything the package exports. Check here before building a UI component in an app, and update this
file in the same PR that adds or changes one.

The live pages show every component with its settings, at https://msvens.github.io/mellow-ui/, and
end with all its props: type, default, whether it is required, and what it does. They follow `main`,
so they can be a little ahead of the latest release.

| Component          | Use it for                                                          | Live page                                                                            |
| ------------------ | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `Badge`            | A short label: a status, a count or a tag, with an optional tooltip | [badge](https://msvens.github.io/mellow-ui/components/badge)                         |
| `Button`           | A button, or with `href` a link that looks like one                 | [button](https://msvens.github.io/mellow-ui/components/button)                       |
| `Card`             | A box with the theme's corners and line                             | [card](https://msvens.github.io/mellow-ui/components/card)                           |
| `Carousel`         | A turning ring of cards, with anything on them                      | [carousel](https://msvens.github.io/mellow-ui/components/carousel)                   |
| `Checkbox`         | A box to tick                                                       | [checkbox](https://msvens.github.io/mellow-ui/components/checkbox)                   |
| `Collapsible`      | A row that opens to show more                                       | [collapsible](https://msvens.github.io/mellow-ui/components/collapsible)             |
| `ConfirmDialog`    | A question before an action: a function, or a SvelteKit form action | [confirm-dialog](https://msvens.github.io/mellow-ui/components/confirm-dialog)       |
| `DatePicker`       | A calendar for choosing a day or a month                            | [date-picker](https://msvens.github.io/mellow-ui/components/date-picker)             |
| `Dialog`           | A window on top of the page, also as a form                         | [dialog](https://msvens.github.io/mellow-ui/components/dialog)                       |
| `Footer`           | A row of links for the bottom of the page                           | [footer](https://msvens.github.io/mellow-ui/components/footer)                       |
| `IconButton`       | A round icon button with a tooltip                                  | [icon-button](https://msvens.github.io/mellow-ui/components/icon-button)             |
| `Link`             | A text link in the theme's colours                                  | [link](https://msvens.github.io/mellow-ui/components/link)                           |
| `Navbar`           | The site bar: brand, links, dropdowns, buttons and a phone menu     | [navbar](https://msvens.github.io/mellow-ui/components/navbar)                       |
| `Notice`           | A message in the page, or a quiet loading, empty or error line      | [notice](https://msvens.github.io/mellow-ui/components/notice)                       |
| `PhotoCarousel`    | `Carousel` with photos on the cards                                 | [photo-carousel](https://msvens.github.io/mellow-ui/components/photo-carousel)       |
| `PhotoGrid`        | Thumbnails in a grid, with lazy loading and optional buttons        | [photo-grid](https://msvens.github.io/mellow-ui/components/photo-grid)               |
| `Popover`          | A panel at a button or at any element, that closes on its own       | [popover](https://msvens.github.io/mellow-ui/components/popover)                     |
| `RadioGroup`       | One choice out of a few                                             | [radio-group](https://msvens.github.io/mellow-ui/components/radio-group)             |
| `SearchPicker`     | A field that searches on Enter, then lists results to pick from     | [search-picker](https://msvens.github.io/mellow-ui/components/search-picker)         |
| `SegmentedControl` | One choice of a few, all in view, as one row or as chips            | [segmented-control](https://msvens.github.io/mellow-ui/components/segmented-control) |
| `Select`           | A dropdown, with optional search and multiple choice                | [select](https://msvens.github.io/mellow-ui/components/select)                       |
| `Slider`           | A number in a range, by dragging                                    | [slider](https://msvens.github.io/mellow-ui/components/slider)                       |
| `Table`            | Rows and columns, with sorting, paging and clickable rows           | [table](https://msvens.github.io/mellow-ui/components/table)                         |
| `Tabs`             | A strip of tabs, as buttons or as links to pages                    | [tabs](https://msvens.github.io/mellow-ui/components/tabs)                           |
| `TextField`        | Text, numbers, search and multi-line text, with hint and error      | [text-field](https://msvens.github.io/mellow-ui/components/text-field)               |
| `Toaster`, `toast` | Short messages in the corner, also on top of a `Dialog`             | [toaster](https://msvens.github.io/mellow-ui/components/toaster)                     |
| `Toggle`           | An on/off switch                                                    | [toggle](https://msvens.github.io/mellow-ui/components/toggle)                       |
| `Tooltip`          | Only the bubble, when `IconButton` doesn't fit                      | [tooltip](https://msvens.github.io/mellow-ui/components/tooltip)                     |
| `theme.css`        | The colour names every component uses, with light/dark values       | [theme](https://msvens.github.io/mellow-ui/theme)                                    |
| `themes/*.css`     | Crisp, Soft and Brutal: corners, lines, shadows, spacing and font   | [themes](https://msvens.github.io/mellow-ui/themes)                                  |
| `createTheme`      | Light/dark choice: stored, with a fixed default or the OS's         | [theme](https://msvens.github.io/mellow-ui/theme)                                    |
| `preventFieldZoom` | Stops iPhones from zooming into small fields                        | [text-field](https://msvens.github.io/mellow-ui/components/text-field)               |

# Examples

The usual way to use each one. Everything is imported from `@msvens/mellow-ui`.

## Button

`variant`: `contained`, `outlined` or `text`. `color`: `default`, `primary`, `warning` or `error`.

```svelte
<Button color="primary" onclick={save}>Save</Button>
<Button href="/about" variant="outlined" compact>About</Button>
```

## IconButton

Icons come from `svelte-hero-icons`. `title` is the tooltip and the accessible name. `busy` turns
the icon, e.g. while a refresh runs.

```svelte
<IconButton icon={Cog6Tooth} title="Settings" onclick={save} />
<IconButton icon={ArrowPath} title="Refresh" busy={refreshing} onclick={refresh} />
```

## Link

`color`: `link`, `fg`, `muted` or `inherit` (the colour of the text around it). `underline`:
`always`, `hover` or `never`. Without `href` it is a button that looks like a link.

```svelte
<Link href="/about" color="muted">About</Link>
<Link onclick={() => (more = !more)} aria-expanded={more}>Show more</Link>
```

## TextField

Takes the attributes of `<input>`, such as `type` and `required`. With `rows` it has several lines;
`resize="none"` keeps their height fixed.

```svelte
<TextField label="Name" bind:value={name} hint="As on your passport" error={nameError} />
<TextField label="About you" rows={4} bind:value={about} />
<TextField label="Search" type="search" oninput={(event) => find(event.currentTarget.value)} />
```

## Checkbox, Toggle and RadioGroup

```svelte
<Checkbox label="Remember me" bind:checked={remember} />
<Toggle label="Notifications" bind:checked={notify} />
<Toggle label="Live" labelPosition="start" bind:checked={live} />
<RadioGroup
	label="Order"
	options={[
		{ value: 'new', label: 'Newest first' },
		{ value: 'old', label: 'Oldest first' }
	]}
	bind:value={order}
/>
```

## Select

With `multiple`, the value is an array. `null` means nothing is chosen. It fills its container;
`class="w-auto"` makes it as wide as its content. Without a `label` or `aria-label`, the placeholder
names the list. An option's `title` shows on hover. Any `labels` left out keep their English
default, here and in DatePicker. `hint` and `error` work as in TextField, here and in DatePicker.

The button's role differs with `search`, as each pattern has it: without it the button is the
`combobox`; with it the button is a plain `button`, and the search field inside is the `combobox`.
In tests, find it by its label: `getByLabelText('Year')`, or the role that applies.

```svelte
<Select
	label="Year"
	options={[
		{ value: 2026, label: '2026' },
		{ value: 2025, label: '2025' }
	]}
	bind:value={year}
	onchange={(value) => loadYear(value)}
/>
<Select label="Clubs" options={clubs} bind:value={chosenClubs} multiple search />
<Select label="Club" options={clubs} bind:value={club} error={clubError} hint="Where you play" />
```

## Slider

A range input underneath, so the keyboard and screen readers know it. `oninput` is called while it
is dragged. `valueText` shows the value beside it as you write it, and is read out in place of the
number. `inactive` fades it but leaves it movable.

```svelte
<Slider
	label="Titles"
	bind:value={weight}
	step={5}
	valueText={(value) => (value === 0 ? 'Off' : `${value}%`)}
	inactive={weight === 0}
	oninput={(event) => rerank(event.currentTarget.valueAsNumber)}
/>
<Slider aria-label="Balance" bind:value={balance} startLabel="Peak" endLabel="Longevity" />
```

## DatePicker

The value is text: `2026-12-19`, or `2026-12` with `mode="month"`.

```svelte
<DatePicker label="From" bind:value={from} max={to} locale="sv" clearable />
<DatePicker label="Month" bind:value={month} mode="month" />
```

## Dialog

With `onclose` the app decides whether it closes. With `onsubmit` it is a form; its `onsubmit` never
posts. For a SvelteKit form action, put a real `<form id="rename" method="POST" use:enhance>` inside,
and a `<Button type="submit" form="rename">` in `actions`. For a plain question, use ConfirmDialog.

```svelte
<Dialog bind:open title="Delete album" size="sm">
	The photos themselves are kept.

	{#snippet actions()}
		<Button variant="text" onclick={() => (open = false)}>Cancel</Button>
		<Button color="error" onclick={remove}>Delete</Button>
	{/snippet}
</Dialog>
```

## ConfirmDialog

Confirm calls `onconfirm`, or with `action` posts a real form, with any inputs inside. While it works
the buttons wait, and it closes when it is done; after a failure it stays open. For a form action
without a reload, pass SvelteKit's `enhance` from `$app/forms`: `{enhance}`. The library can't
import it.

```svelte
<ConfirmDialog
	bind:open
	title="Delete the album?"
	confirmLabel="Delete"
	busyLabel="Deleting…"
	color="error"
	onconfirm={remove}
>
	The photos themselves are kept.
</ConfirmDialog>
<ConfirmDialog bind:open title="Delete the post?" confirmLabel="Delete" action="?/delete">
	<input type="hidden" name="id" value="7" />
</ConfirmDialog>
```

## Table

`cell` takes a snippet, for links and the like. A column with `sortValue` can be sorted.
`hideBelow: 'sm' | 'md'` hides a column on narrow screens (`hideOnPhone` is `md`). `getRowKey` also
gets the row's place in `data`.

```svelte
<Table
	data={players}
	columns={[
		{ id: 'name', header: 'Name', accessor: 'name', sortValue: (p) => p.name },
		{ id: 'club', header: 'Club', accessor: 'club', hideOnPhone: true },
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
	empty="No players"
/>
```

## Notice

`tone`: `info`, `success`, `warning`, `error` or `muted`. `variant="line"` is a quiet line, e.g. for
loading or nothing found. `live` has it read out when it appears. Table takes `loading` and `error`;
with rows on screen, `loading` dims them until the new list is there.

```svelte
<Notice tone="error">Could not load the results.</Notice>
<Notice variant="line">Loading…</Notice>
<Table
	data={players}
	{columns}
	getRowKey={(p) => p.id}
	empty="No players"
	loading={busy ? 'Loading…' : undefined}
/>
```

## Badge and Card

`tone`: `muted`, `info`, `success`, `warning` or `error`; `variant`: `tinted`, `solid` or `outlined`.
Other colours, e.g. per category, go in `class`. `label` is read out in place of a count. With
`tooltip` the badge can be focused. Card is a box with the theme's corners, line and `p-4`; `as`
makes it a `section`, `article` or `li`.

```svelte
<Badge tone="success">Finished</Badge>
<Badge tone="error" variant="solid" label="2 need attention">2</Badge>
<Badge tooltip="Games in this group are not rated.">Unrated</Badge>
<Card>
	<h2 class="font-medium">Contact</h2>
</Card>
```

## Tabs

Buttons that switch what the page shows; with `href` on the items, links to pages.

```svelte
<Tabs
	label="History"
	items={[
		{ value: 'games', label: 'Games' },
		{ value: 'rating', label: 'Rating' }
	]}
	bind:value={tab}
/>
<Tabs
	label="Rounds"
	items={rounds.map((r) => ({ value: r, label: `Round ${r}`, sublabel: dateOf(r) }))}
	bind:value={round}
	compact
/>
```

## SegmentedControl and Collapsible

```svelte
<SegmentedControl label="Text size" options={sizes} bind:value={size} />
<SegmentedControl label="Rating" options={kinds} bind:value={kind} variant="chips" />
<SegmentedControl label="Text size" options={sizes} bind:value={size}>
	{#snippet option(o)}<span style:font-size={o.value}>A</span>{/snippet}
</SegmentedControl>

<Collapsible bind:open>
	{#snippet summary()}Norra – Wasa{/snippet}
	<p>Four boards.</p>
</Collapsible>
```

## Popover

At a `trigger`, whose props go on its button, or at an `anchor` elsewhere that the page opens it
from. `align="end"` lines up the right edges. `anchored` and `dismiss`, which it is built on, are
exported for an app's own panels.

```svelte
<Popover label="Legend" align="end" class="w-48">
	{#snippet trigger(props)}
		<Button variant="outlined" compact {...props}>Legend</Button>
	{/snippet}
	<p>Blue: open tournaments</p>
</Popover>
<Popover label="Day {day}" anchor={cell} bind:open={dayOpen}><p>Norra Open</p></Popover>
```

## SearchPicker

Searches when the visitor presses Enter or the button, or with `searchOn="input"` as they type
(after a pause, `delay`, from `minLength` characters). `search` gets a `signal` that a newer search
aborts. A failed search shows `labels.error`. A detail follows the name after a `·`.

```svelte
<SearchPicker
	label="Player"
	search={(text) => findPlayers(text)}
	getKey={(p) => p.id}
	optionLabel={(p) => p.name}
	optionDetail={(p) => p.club}
	onselect={(p) => (chosen = p)}
	labels={{ noResults: 'No players found' }}
/>
```

## PhotoGrid, PhotoCarousel and Carousel

A photo has `id`, `href`, `src` and `alt`, and optionally `srcLarge` and `duration`.
`aspectRatio` sets the shape of the tiles or cards, as `4 / 5` or `0.8`. They are square by default.

```svelte
<PhotoGrid {photos} columns={4} phoneColumns={3} empty="No photos" />
<PhotoCarousel {photos} variant="full" aspectRatio="4 / 5" empty="No photos" />

<Carousel items={players} getKey={(p) => p.id} empty="No players">
	{#snippet card(player)}<p class="p-4">{player.name}</p>{/snippet}
</Carousel>
```

## Navbar

An item with its own `items` is a dropdown. Every item can have an `icon`. On the right:
`leadingActions`, then `endItems`, then `actions`. `aria-label` names the bar; `class` goes on it.
The bar leaves the size of your action buttons to you: for bigger ones on phones, give an
`IconButton` `size="small"` and `class="max-md:size-10"`.

`position="fixed"` pins the bar to the window, so it doesn't bounce with the page on macOS and iOS;
it keeps its own space free, so the page needs no spacer. `translucent` lets the page show through,
blurred. A shadow under the bar is a theme value: `--ui-navbar-shadow`, none by default. A link with
`external: true` opens in a new tab and is never the current page. `contentClass` lines the bar's
content up with the page's column (`contentClass="max-w-4xl px-6"`); the bar's background and line
stay full width.

```svelte
<Navbar
	currentPath={page.url.pathname}
	items={[
		{ href: '/today', label: 'Today', pinned: true },
		{ label: 'More', items: [{ href: '/guide', label: 'Guide' }] }
	]}
>
	{#snippet brand()}my app{/snippet}
	{#snippet actions()}<IconButton icon={User} title="Account" />{/snippet}
</Navbar>
```

## Footer

```svelte
<Footer
	links={[
		{ href: '/about', label: 'About' },
		{ href: '/contact', label: 'Contact' }
	]}
/>
```

## Toaster

Once in the root layout. Then call `toast.success('Saved')`, or `info`, `warning` or `error`, from
anywhere.

```svelte
<Toaster />
<Button onclick={() => toast.success('Saved')}>Save</Button>
```

## Tooltip

For what `IconButton` can't do. The app decides when it is open.

```svelte
<button bind:this={anchor} onmouseenter={() => (tip = true)} onmouseleave={() => (tip = false)}>
	Rating
</button>
<Tooltip {anchor} open={tip} title="After the last tournament" />
```

`theme.css`, `createTheme` and `preventFieldZoom` are set up once per app: see the
[README](https://github.com/msvens/mellow-ui#readme).
