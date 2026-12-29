<script module lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';

	export interface DatePickerLabels {
		/** Accessible name of the button to the previous month. */
		previousMonth: string;
		/** Of the button to the next month. */
		nextMonth: string;
		/** Of the button to the previous year. */
		previousYear: string;
		/** Of the button to the next year. */
		nextYear: string;
		/** The button that empties the field, with `clearable`. */
		clear: string;
	}

	interface OwnProps {
		/** `YYYY-MM-DD`, or `YYYY-MM` with `mode="month"`. Empty when nothing is chosen. */
		value?: string;
		/** Called when the visitor chooses a date, with the new value. */
		onchange?: (value: string) => void;
		/** `month` chooses a month, with no day. */
		mode?: 'date' | 'month';
		/** The first date that can be chosen, written as `value` is. */
		min?: string;
		/** The last date that can be chosen, written as `value` is. */
		max?: string;
		/** Offers a button that empties the field. */
		clearable?: boolean;
		/** Language of the dates, e.g. `sv`. */
		locale?: string;
		/** Above the field, and its accessible name. */
		label?: string;
		/** Shown when nothing is chosen. */
		placeholder?: string;
		/** Help below the field. An error takes its place. */
		hint?: string;
		/** Says what is wrong, and marks the field as invalid. */
		error?: string;
		/** Any left out keep their English default. */
		labels?: Partial<DatePickerLabels>;
		/** Name in a form. */
		name?: string;
		/** Less padding, for rows of controls. */
		compact?: boolean;
		/** The field can't be used. */
		disabled?: boolean;
		/** For the whole field, label included. It fills its container unless this says otherwise. */
		class?: string;
	}

	/** Other attributes go to the button. Without a `label`, give an `aria-label`. */
	export type DatePickerProps = OwnProps &
		Omit<HTMLButtonAttributes, keyof OwnProps | 'children' | 'type'>;
</script>

<script lang="ts">
	import { tick, untrack } from 'svelte';
	import { Calendar, ChevronDown, ChevronLeft, ChevronRight, Icon } from 'svelte-hero-icons';
	import { anchored } from '../attachments/anchored.js';
	import { dismiss } from '../attachments/dismiss.js';
	import {
		addDays,
		addMonths,
		clampDate,
		formatDate,
		monthDays,
		parseDate,
		today,
		weekday,
		yearMonths
	} from './calendar.js';
	import {
		dropdownButton,
		fieldMessage,
		fieldPaddingY,
		focusOutline,
		resetWithForm
	} from './field.js';

	let {
		value = $bindable(''),
		onchange,
		mode = 'date',
		min,
		max,
		clearable = false,
		// Not the browser's own language: the server doesn't know that one.
		locale = 'en-GB',
		label,
		placeholder = 'Choose a date',
		labels: givenLabels,
		name,
		hint,
		error,
		compact = false,
		disabled = false,
		class: cls = '',
		id,
		...rest
	}: DatePickerProps = $props();

	// What a reset of the form goes back to, as `defaultValue` is for the browser's own fields.
	const initial = untrack(() => value);

	let labels: DatePickerLabels = $derived({
		previousMonth: 'Previous month',
		nextMonth: 'Next month',
		previousYear: 'Previous year',
		nextYear: 'Next year',
		clear: 'Clear',
		...givenLabels
	});

	const uid = $props.id();
	let buttonId = $derived(id ?? uid);

	let chosen = $derived(parseDate(value));
	let first = $derived(parseDate(min));
	let last = $derived.by(() => {
		const date = parseDate(max);
		// A month as the limit includes all of its days.
		return date && max!.length === 7 ? addDays(addMonths(date, 1), -1) : date;
	});

	let open = $state(false);
	/** The days of a month, or the months of a year. */
	let view = $state<'days' | 'months'>('days');
	/** The date that the keyboard is at. The calendar shows its month, or its year. */
	let cursor = $state('');

	let button = $state<HTMLButtonElement>();
	let panel = $state<HTMLElement>();

	let text = $derived(
		chosen
			? formatDate(
					chosen,
					locale,
					mode === 'month'
						? { month: 'long', year: 'numeric' }
						: { day: 'numeric', month: 'short', year: 'numeric' }
				)
			: ''
	);

	const month = (date: string) => date.slice(0, 7);
	const allowed = (date: string) =>
		view === 'days'
			? date === clampDate(date, first, last)
			: !(first && month(date) < month(first)) && !(last && month(date) > month(last));

	/** The cell that stands for a date: itself, or its month. */
	const cellOf = (date: string) => (view === 'days' ? date : `${month(date)}-01`);
	const page = $derived(view === 'days' ? 1 : 12);
	const canPage = (by: number) => {
		const target = addMonths(`${month(cursor)}-01`, by * page);
		const size = view === 'days' ? 7 : 4;
		if (by < 0) return !first || target.slice(0, size) >= first.slice(0, size);
		return !last || target.slice(0, size) <= last.slice(0, size);
	};

	async function focusCursor() {
		await tick();
		panel
			?.querySelector<HTMLElement>(`[data-date="${cellOf(cursor)}"]`)
			?.focus({ preventScroll: true });
	}

	function moveTo(date: string) {
		cursor = clampDate(date, first, last);
	}

	function show() {
		if (disabled) return;
		view = mode === 'month' ? 'months' : 'days';
		moveTo(chosen ?? today());
		open = true;
		void focusCursor();
	}

	function close() {
		open = false;
	}

	function set(next: string) {
		value = next;
		onchange?.(next);
		close();
		button?.focus();
	}

	function choose(date: string) {
		if (view === 'days') return set(date);
		if (mode === 'month') return set(month(date));
		// On to the days of that month.
		moveTo(date);
		view = 'days';
		void focusCursor();
	}

	function onbuttonkeydown(event: KeyboardEvent) {
		if (open || (event.key !== 'ArrowDown' && event.key !== 'ArrowUp')) return;
		event.preventDefault();
		show();
	}

	function onpanelkeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			close();
			button?.focus();
			event.preventDefault();
			// Not for a dialog around it, which would close as well.
			event.stopPropagation();
			return;
		}
		// The rest is for the days and months, not for the buttons above them.
		if (!(event.target as HTMLElement).dataset.date) return;
		if (event.ctrlKey || event.metaKey || event.altKey) return;

		const step = (days: number, months: number) =>
			view === 'days' ? addDays(cursor, days) : addMonths(cursor, months);
		const moves: Record<string, () => string> = {
			ArrowLeft: () => step(-1, -1),
			ArrowRight: () => step(1, 1),
			ArrowUp: () => step(-7, -3),
			ArrowDown: () => step(7, 3),
			Home: () => (view === 'days' ? addDays(cursor, -weekday(cursor)) : yearMonths(cursor)[0]),
			End: () => (view === 'days' ? addDays(cursor, 6 - weekday(cursor)) : yearMonths(cursor)[11]),
			PageUp: () => addMonths(cursor, event.shiftKey ? -12 : -page),
			PageDown: () => addMonths(cursor, event.shiftKey ? 12 : page)
		};
		const move = moves[event.key];
		if (!move) return;
		event.preventDefault();
		moveTo(move());
		void focusCursor();
	}

	const pageButton =
		'cursor-pointer rounded p-1.5 text-fg-muted hover:bg-surface-hover disabled:pointer-events-none disabled:opacity-30';
	const cellClasses = (date: string, quiet = false) => [
		'cursor-pointer text-sm disabled:pointer-events-none disabled:opacity-30',
		focusOutline,
		chosen && cellOf(chosen) === date
			? 'bg-accent/(--ui-fill) text-on-accent'
			: ['hover:bg-surface-hover', quiet ? 'text-fg-muted opacity-60' : 'text-fg'],
		cellOf(today()) === date && 'ring-1 ring-accent ring-inset'
	];
</script>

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
		{@attach resetWithForm(() => (value = initial))}
		aria-haspopup="dialog"
		aria-expanded={open}
		aria-labelledby={label ? `${uid}-label ${buttonId}` : undefined}
		bind:this={button}
		onclick={() => (open ? close() : show())}
		onkeydown={onbuttonkeydown}
		{...fieldMessage(uid, hint, error)}
		class={[dropdownButton(error), fieldPaddingY(compact)]}
	>
		<span class={['min-w-0 flex-1 truncate', text ? 'text-fg' : 'text-fg-muted']}>
			{text || placeholder}
		</span>
		<Icon src={Calendar} class="size-4 shrink-0 text-fg-muted md:size-5" aria-hidden="true" />
	</button>

	{#if error}
		<p id="{uid}-error" class="mt-1 text-xs text-danger-text">{error}</p>
	{:else if hint}
		<p id="{uid}-hint" class="mt-1 text-xs text-fg-muted">{hint}</p>
	{/if}

	{#if name}<input type="hidden" {name} {value} {disabled} />{/if}

	{#if open}
		<div
			bind:this={panel}
			role="dialog"
			aria-label={label ?? rest['aria-label'] ?? placeholder}
			tabindex="-1"
			onkeydown={onpanelkeydown}
			class="w-70 overflow-y-auto rounded-(--ui-radius-box) border-(length:--ui-border-width) border-(--ui-panel-border) bg-(--ui-surface-raised) p-3 text-fg [box-shadow:var(--ui-shadow-menu)] [backdrop-filter:var(--ui-panel-backdrop)]"
			{@attach anchored(() => button, { matchWidth: false, shrink: false })}
		>
			<div class="mb-2 flex items-center justify-between">
				<button
					type="button"
					aria-label={view === 'days' ? labels.previousMonth : labels.previousYear}
					disabled={!canPage(-1)}
					onclick={() => moveTo(addMonths(cursor, -page))}
					class={[pageButton, focusOutline]}
				>
					<Icon src={ChevronLeft} class="size-4" aria-hidden="true" />
				</button>
				{#if view === 'days'}
					<button
						type="button"
						aria-live="polite"
						onclick={() => {
							view = 'months';
							void focusCursor();
						}}
						class={[
							'flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-sm font-medium hover:bg-surface-hover',
							focusOutline
						]}
					>
						{formatDate(cursor, locale, { month: 'long', year: 'numeric' })}
						<Icon src={ChevronDown} class="size-3.5 text-fg-muted" aria-hidden="true" />
					</button>
				{:else}
					<span aria-live="polite" class="px-2 py-1 text-sm font-medium">{cursor.slice(0, 4)}</span>
				{/if}
				<button
					type="button"
					aria-label={view === 'days' ? labels.nextMonth : labels.nextYear}
					disabled={!canPage(1)}
					onclick={() => moveTo(addMonths(cursor, page))}
					class={[pageButton, focusOutline]}
				>
					<Icon src={ChevronRight} class="size-4" aria-hidden="true" />
				</button>
			</div>

			{#if view === 'days'}
				{@const days = monthDays(cursor)}
				<div class="grid grid-cols-7 justify-items-center">
					{#each days.slice(0, 7) as day (day)}
						<span aria-hidden="true" class="flex h-7 items-center text-xs text-fg-muted">
							{formatDate(day, locale, { weekday: 'narrow' })}
						</span>
					{/each}
					{#each days as day (day)}
						<button
							type="button"
							data-date={day}
							tabindex={day === cursor ? 0 : -1}
							disabled={!allowed(day)}
							aria-label={formatDate(day, locale, { dateStyle: 'full' })}
							aria-pressed={day === chosen}
							aria-current={day === today() ? 'date' : undefined}
							onclick={() => choose(day)}
							class={['size-9 rounded-full', cellClasses(day, month(day) !== month(cursor))]}
						>
							{Number(day.slice(8))}
						</button>
					{/each}
				</div>
			{:else}
				<div class="grid grid-cols-3 gap-1">
					{#each yearMonths(cursor) as date (date)}
						<button
							type="button"
							data-date={date}
							tabindex={date === cellOf(cursor) ? 0 : -1}
							disabled={!allowed(date)}
							aria-label={formatDate(date, locale, { month: 'long', year: 'numeric' })}
							aria-pressed={chosen !== undefined && cellOf(chosen) === date}
							onclick={() => choose(date)}
							class={['rounded px-3 py-2', cellClasses(date)]}
						>
							{formatDate(date, locale, { month: 'short' })}
						</button>
					{/each}
				</div>
			{/if}

			{#if clearable && value}
				<div class="mt-2 border-t border-line pt-2 text-center">
					<button
						type="button"
						onclick={() => set('')}
						class={[
							'cursor-pointer rounded px-3 py-1 text-sm text-link hover:bg-link/10',
							focusOutline
						]}
					>
						{labels.clear}
					</button>
				</div>
			{/if}
		</div>
	{/if}
</div>
