<script module lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import type { SelectLabels, SelectOption } from './select.js';

	interface OwnProps<T> {
		/** The choices, in order. */
		options: readonly SelectOption<T>[];
		/** Above the field, and its accessible name. */
		label?: string;
		/** Shown when nothing is chosen. */
		placeholder?: string;
		/** Help below the field. An error takes its place. */
		hint?: string;
		/** Says what is wrong, and marks the field as invalid. */
		error?: string;
		/** A search field above the options, for long lists. */
		search?: boolean;
		/** Any left out keep their English default. */
		labels?: Partial<SelectLabels>;
		/** Name in a form. */
		name?: string;
		/** Less padding, for rows of controls. */
		compact?: boolean;
		/** The field can't be used. */
		disabled?: boolean;
		/** For the whole field, label included. It fills its container unless this says otherwise. */
		class?: string;
	}

	/**
	 * Other attributes go to the button. Without a `label`, give an `aria-label`.
	 *
	 * `M` follows from `multiple`, as `H` does from `href` in `ButtonProps`.
	 */
	export type SelectProps<T, M extends boolean = boolean> = OwnProps<T> &
		Omit<HTMLButtonAttributes, keyof OwnProps<T> | 'value' | 'onchange' | 'children' | 'type'> & {
			/** Lets the visitor pick several. `value` is then an array. */
			multiple?: M;
		} & (M extends true
			? { multiple: true; value?: T[]; onchange?: (value: T[]) => void }
			: {
					multiple?: false;
					/** `null` or `undefined`: nothing chosen. */
					value?: T | null;
					/** Called when the visitor chooses something, with the new value. */
					onchange?: (value: T) => void;
				});
</script>

<script lang="ts" generics="T extends string | number, M extends boolean = false">
	import { tick, untrack } from 'svelte';
	import { Check, ChevronDown, Icon } from 'svelte-hero-icons';
	import { anchored } from '../attachments/anchored.js';
	import { dismiss } from '../attachments/dismiss.js';
	import {
		dropdownButton,
		fieldMessage,
		fieldBorder,
		fieldPaddingY,
		fieldText,
		resetWithForm
	} from './field.js';
	import { findByTyping, findEnabled, groupOptions, searchOptions } from './select.js';

	let {
		options,
		value = $bindable(),
		multiple,
		onchange,
		label,
		placeholder = 'Select…',
		search = false,
		labels: givenLabels,
		name,
		hint,
		error,
		compact = false,
		disabled = false,
		class: cls = '',
		id,
		...rest
	}: SelectProps<T, M> = $props();

	// What a reset of the form goes back to, as `defaultValue` is for the browser's own fields.
	const initial = untrack(() => value);
	const reset = () => {
		value = (Array.isArray(initial) ? [...initial] : initial) as typeof value;
	};

	let labels: SelectLabels = $derived({
		search: 'Search',
		noResults: 'Nothing found',
		count: (shown, total) => `${shown} of ${total}`,
		...givenLabels
	});

	const uid = $props.id();
	let buttonId = $derived(id ?? uid);
	const optionId = (index: number) => `${uid}-option-${index}`;

	let open = $state(false);
	/** The option that Enter chooses, as an index into `shown`. */
	let active = $state(-1);
	let searched = $state('');
	/** Letters typed to jump to an option, and when the last one was. */
	let typed = '';
	let typedAt = -Infinity;

	let button = $state<HTMLButtonElement>();
	let input = $state<HTMLInputElement>();
	let list = $state<HTMLElement>();

	let chosen = $derived(
		(multiple ? ((value as T[] | undefined) ?? []) : value == null ? [] : [value]) as T[]
	);
	let shown = $derived(searchOptions(options, searched));
	let runs = $derived(groupOptions(shown));
	let text = $derived(
		options
			.filter((o) => chosen.includes(o.value))
			.map((o) => o.label)
			.join(', ')
	);

	async function setActive(index: number) {
		if (index === -1) return;
		active = index;
		await tick();
		// jsdom has no scrollIntoView.
		list?.querySelector(`#${CSS.escape(optionId(index))}`)?.scrollIntoView?.({ block: 'nearest' });
	}

	async function show(index = options.findIndex((o) => chosen.includes(o.value))) {
		if (disabled) return;
		open = true;
		void setActive(index === -1 ? findEnabled(options, 0, 1) : index);
		if (search) {
			await tick();
			input?.focus({ preventScroll: true });
		}
	}

	function close() {
		open = false;
		active = -1;
		searched = '';
		typedAt = -Infinity;
	}

	function choose(index: number) {
		const option = shown[index];
		if (!option || option.disabled) return;
		if (multiple) {
			const next = chosen.includes(option.value)
				? chosen.filter((v) => v !== option.value)
				: [...chosen, option.value];
			value = next;
			(onchange as ((value: T[]) => void) | undefined)?.(next);
		} else {
			value = option.value;
			(onchange as ((value: T) => void) | undefined)?.(option.value);
			close();
			button?.focus();
		}
	}

	function type(letter: string, now: number) {
		typed = now - typedAt > 600 ? letter : typed + letter;
		typedAt = now;
		const from = open ? active : options.findIndex((o) => chosen.includes(o.value));
		const index = findByTyping(options, typed, from);
		if (index === -1) return;
		if (open) void setActive(index);
		else void show(index);
	}

	/** For the button, and for the search field while that has focus. */
	function onkeydown(event: KeyboardEvent) {
		if (event.ctrlKey || event.metaKey || event.altKey) return;
		const inSearch = event.currentTarget === input;

		switch (event.key) {
			case 'Escape':
				if (!open) return;
				close();
				button?.focus();
				// Not for a dialog around it, which would close as well.
				event.stopPropagation();
				break;
			case 'Tab':
				close();
				return;
			case 'Enter':
				if (open) choose(active);
				else void show();
				break;
			case 'ArrowDown':
			case 'ArrowUp': {
				const step = event.key === 'ArrowDown' ? 1 : -1;
				if (open) void setActive(findEnabled(shown, active + step, step));
				else void show();
				break;
			}
			case 'Home':
			case 'End':
				// In a search field these move the cursor.
				if (inSearch || !open) return;
				void setActive(
					event.key === 'Home' ? findEnabled(shown, 0, 1) : findEnabled(shown, shown.length - 1, -1)
				);
				break;
			default:
				if (inSearch || event.key.length !== 1) return;
				if (event.key === ' ' && event.timeStamp - typedAt > 600) {
					if (open) choose(active);
					else void show();
				} else if (!search) {
					type(event.key, event.timeStamp);
				}
		}
		event.preventDefault();
	}

	let popupAttributes = $derived({
		role: 'combobox',
		'aria-expanded': open,
		'aria-haspopup': 'listbox',
		'aria-controls': open ? `${uid}-list` : undefined,
		'aria-activedescendant': open && active !== -1 ? optionId(active) : undefined
	} as const);
</script>

{#snippet optionRow(option: SelectOption<T>, index: number, indented: boolean)}
	{@const selected = chosen.includes(option.value)}
	<button
		type="button"
		role="option"
		id={optionId(index)}
		tabindex="-1"
		disabled={option.disabled}
		title={option.title}
		aria-selected={selected}
		onclick={() => choose(index)}
		onpointermove={() => (active = index)}
		class={[
			'flex w-full shrink-0 scroll-my-1 items-center gap-2 rounded py-1.5 pr-2 text-left',
			'enabled:cursor-pointer disabled:opacity-50',
			indented ? 'pl-5' : 'pl-2',
			index === active && 'bg-surface-hover',
			selected ? 'font-medium text-fg' : 'text-fg-muted'
		]}
	>
		{#if multiple}
			<span
				class={[
					'grid size-4 shrink-0 place-content-center rounded-sm border',
					selected ? 'border-accent bg-accent/(--ui-fill) text-on-accent' : fieldBorder
				]}
			>
				{#if selected}<Icon src={Check} class="size-3 stroke-3" aria-hidden="true" />{/if}
			</span>
		{/if}
		<span class="min-w-0 flex-1">
			<span class="block">{option.label}</span>
			{#if option.subtitle}
				<span class="block text-xs font-normal text-fg-muted">{option.subtitle}</span>
			{/if}
		</span>
		{#if !multiple}
			<Icon
				src={Check}
				class="size-4 shrink-0 text-link {selected ? '' : 'invisible'}"
				aria-hidden="true"
			/>
		{/if}
	</button>
{/snippet}

<!-- `soft` gives way to any width in `class`. -->
<div class={['base:w-full', cls]} {@attach dismiss(close)}>
	{#if label}
		<label for={buttonId} id="{uid}-label" class="mb-1 block text-xs text-fg-muted">{label}</label>
	{/if}
	<button
		{...rest}
		type="button"
		id={buttonId}
		{disabled}
		{...search ? { 'aria-haspopup': 'listbox', 'aria-expanded': open } : popupAttributes}
		aria-labelledby={label ? `${uid}-label${search ? ` ${buttonId}` : ''}` : undefined}
		bind:this={button}
		{@attach resetWithForm(reset)}
		onclick={() => (open ? close() : show())}
		{onkeydown}
		{...fieldMessage(uid, hint, error)}
		class={[dropdownButton(error), fieldPaddingY(compact)]}
	>
		<span class={['min-w-0 flex-1 truncate', text ? 'text-fg' : 'text-fg-muted']}>
			{text || placeholder}
		</span>
		<Icon
			src={ChevronDown}
			class="size-4 shrink-0 text-fg-muted transition-transform md:size-5 {open
				? 'rotate-180'
				: ''}"
			aria-hidden="true"
		/>
	</button>

	{#if error}
		<p id="{uid}-error" class="mt-1 text-xs text-danger-text">{error}</p>
	{:else if hint}
		<p id="{uid}-hint" class="mt-1 text-xs text-fg-muted">{hint}</p>
	{/if}

	{#if name}
		{#each chosen as item (item)}<input type="hidden" {name} value={item} {disabled} />{/each}
	{/if}

	{#if open}
		<div
			class={[
				'flex w-max flex-col overflow-hidden rounded-(--ui-radius-box) border-(length:--ui-border-width) border-(--ui-panel-border) bg-(--ui-surface-raised) text-fg [box-shadow:var(--ui-shadow-menu)] [backdrop-filter:var(--ui-panel-backdrop)]',
				fieldText
			]}
			{@attach anchored(() => button)}
		>
			{#if search}
				<div class="shrink-0 border-b border-line p-2">
					<input
						{...popupAttributes}
						type="text"
						autocomplete="off"
						bind:this={input}
						bind:value={
							() => searched,
							(next) => {
								searched = next;
								active = findEnabled(searchOptions(options, next), 0, 1);
							}
						}
						{onkeydown}
						placeholder={labels.search}
						aria-label={labels.search}
						class={[
							'block w-full rounded-(--ui-radius-field) border bg-transparent px-2 py-1.5 placeholder:text-fg-muted focus:border-(--ui-focus-color) focus:outline-1 focus:-outline-offset-1 focus:outline-(--ui-focus-color)',
							fieldBorder
						]}
					/>
				</div>
			{/if}
			<!-- The height ends in the middle of a row, and the scrollbar is always drawn: both say that
			     there is more below. Pressing the mouse here must not take focus from the keyboard. -->
			<!-- svelte-ignore a11y_interactive_supports_focus -->
			<div
				bind:this={list}
				id="{uid}-list"
				role="listbox"
				aria-multiselectable={multiple || undefined}
				aria-label={label ?? rest['aria-label'] ?? placeholder}
				onmousedown={(event) => event.preventDefault()}
				class="flex max-h-77 min-h-0 [scrollbar-width:thin] [scrollbar-color:var(--ui-line)_transparent] flex-col overflow-y-auto p-1"
			>
				{#each runs as run (run.options[0].index)}
					{#if run.group}
						<div role="group" aria-label={run.group} class="flex shrink-0 flex-col">
							<div
								aria-hidden="true"
								class="px-2 py-1.5 text-xs font-semibold tracking-wide text-fg-muted uppercase"
							>
								{run.group}
							</div>
							{#each run.options as { option, index } (option.value)}
								{@render optionRow(option, index, true)}
							{/each}
						</div>
					{:else}
						{#each run.options as { option, index } (option.value)}
							{@render optionRow(option, index, false)}
						{/each}
					{/if}
				{/each}
				{#if shown.length === 0}
					<p class="px-2 py-1.5 text-center text-fg-muted">{labels.noResults}</p>
				{/if}
			</div>
			{#if searched}
				<div
					aria-live="polite"
					class="shrink-0 border-t border-line px-3 py-1.5 text-xs text-fg-muted"
				>
					{labels.count(shown.length, options.length)}
				</div>
			{/if}
		</div>
	{/if}
</div>
