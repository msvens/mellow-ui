<!--
	Never shown: `pnpm check` fails if an event handler here loses its types. They are easily lost,
	since Svelte's type checker can't tell a plain union of props apart.
-->
<script lang="ts">
	import { createRawSnippet } from 'svelte';
	import { enhance } from '$app/forms';
	import {
		Button,
		DatePicker,
		IconButton,
		Link,
		Popover,
		SearchPicker,
		SegmentedControl,
		Tabs,
		Collapsible,
		ConfirmDialog,
		RadioGroup,
		Select,
		Slider,
		TextField,
		type ButtonProps,
		type IconButtonProps,
		type LinkProps,
		type SelectProps,
		type TextFieldProps
	} from '#lib';

	let {
		href,
		rows,
		button,
		iconButton,
		field
	}: {
		href?: string;
		rows?: number;
		button: ButtonProps;
		iconButton: IconButtonProps;
		field: TextFieldProps;
	} = $props();

	const options = [{ value: 'a', label: 'A' }];
	const years = [{ value: 2026, label: '2026' }];
	let one = $state('a');
	let none = $state<string | null>(null);
	let amount = $state(40);
	let several = $state<string[]>([]);

	const text = (value: string) => value;
	const number = (value: number) => value;
	const texts = (value: string[]) => value;

	const children = createRawSnippet(() => ({ render: () => '<span></span>' }));

	// @ts-expect-error A link can't be disabled.
	export const link: ButtonProps<'/'> = { children, href: '/', disabled: true };
	// @ts-expect-error Only a link has a target.
	export const plain: ButtonProps<undefined> = { children, target: '_blank' };
	// @ts-expect-error A link without an href is a button, which has no target.
	export const action: LinkProps<undefined> = { children, target: '_blank' };
	// @ts-expect-error A multi-line field has no type.
	export const multiline: TextFieldProps<3> = { rows: 3, type: 'email' };
	// @ts-expect-error With `multiple` the value is an array.
	export const multiple: SelectProps<string, true> = { options, multiple: true, value: 'a' };
	// @ts-expect-error Without it, it is not.
	export const single: SelectProps<string, false> = { options, value: ['a'] };
</script>

<Select {options} value={one} onchange={(value) => text(value)} />
<Select {options} value={String(one)} onchange={(value) => text(value)} />
<Select {options} bind:value={one} onchange={(value) => text(value)} />
<Select {options} bind:value={none} onchange={(value) => text(value)} />
<Select options={years} value={2026} onchange={(value) => number(value)} />
<Select {options} multiple bind:value={several} onchange={(value) => texts(value)} />

<TextField bind:value={one} oninput={(e) => text(e.currentTarget.value)} />
<TextField type="email" onkeydown={(e) => text(e.key)} />
<TextField rows={3} oninput={(e) => number(e.currentTarget.rows)} />
<TextField {rows} onkeydown={(e) => text(e.key)} />
<TextField {...field} />

<Button type="submit" disabled onclick={(e) => number(e.clientX)}>Save</Button>
<Button href="#top" target="_blank" onclick={(e) => text(e.currentTarget.href)}>Top</Button>
<Button {href} disabled onclick={(e) => number(e.clientX)}>Either</Button>
<Button {...button} />

<IconButton title="Save" onclick={(e) => number(e.clientX)} onkeydown={(e) => text(e.key)} />
<IconButton title="Top" href="#top" target="_blank" onkeydown={(e) => text(e.key)} />
<IconButton title="Either" {href} onkeydown={(e) => text(e.key)} />
<IconButton {...iconButton} />

<RadioGroup {options} bind:value={one} onchange={(e) => text(e.type)} />
<DatePicker bind:value={one} onchange={(value) => text(value)} onkeydown={(e) => text(e.key)} />

<Link onclick={(e) => number(e.clientX)}>{@render children()}</Link>
<Link href="/" onclick={(e) => number(e.clientX)}>{@render children()}</Link>
<Link {href} onkeydown={(e) => text(e.key)}>{@render children()}</Link>

<Tabs label="Tabs" items={options} value={one} onchange={(value) => text(value)} />
<Tabs label="Years" items={years} value={2026} onchange={(value) => number(value)} />
<SegmentedControl label="Pick" {options} bind:value={one} onchange={(value) => text(value)} />
<Slider
	aria-label="Weight"
	bind:value={amount}
	oninput={(e) => text(String(e.currentTarget.valueAsNumber))}
	onchange={(e) => text(e.currentTarget.value)}
	valueText={(value) => `${value}%`}
/>
<Collapsible summary={children} ontoggle={(open) => (open ? 1 : 0)}>
	{@render children()}
</Collapsible>
<Popover label="Panel" onclose={() => text('closed')}>
	{#snippet trigger(props)}<button {...props}>Open</button>{/snippet}
	{@render children()}
</Popover>
<SearchPicker
	search={async (value) => years.filter((y) => String(y.value).includes(value))}
	getKey={(item) => number(item.value)}
	optionLabel={(item) => item.label}
	onselect={(item) => number(item.value)}
/>

<!-- SvelteKit's own `enhance` must fit the prop. -->
<ConfirmDialog title="Delete?" action="?/delete" {enhance} />
<ConfirmDialog title="Delete?" onconfirm={async () => text('deleted')} />
