<script module lang="ts">
	export interface SearchPickerLabels {
		/** The button, and the field's name when there is no `label`. */
		search: string;
		/** Shown when a search finds nothing. */
		noResults: string;
		/** Shown when a search fails. */
		error: string;
	}

	export interface SearchPickerProps<T> {
		/**
		 * Finds the results for a text. A rejected promise shows `labels.error`. `signal` is aborted
		 * when a newer search replaces this one: hand it to `fetch` to cancel the request.
		 */
		search: (
			text: string,
			options: { signal: AbortSignal }
		) => Promise<readonly T[]> | readonly T[];
		/**
		 * `submit`: on Enter or the button, for slow searches. `input`: as the visitor types, once
		 * they pause, with no button.
		 */
		searchOn?: 'submit' | 'input';
		/** With `searchOn="input"`: milliseconds after the last key before it searches. */
		delay?: number;
		/** With `searchOn="input"`: the fewest characters it searches for. */
		minLength?: number;
		/** A key that stays with a result, e.g. its id. */
		getKey: (item: T) => string | number;
		/** A result's name. Choosing one also puts this in the field. */
		optionLabel: (item: T) => string;
		/** A second, quieter text after the name, e.g. a club. */
		optionDetail?: (item: T) => string | undefined;
		/** Called with the result the visitor chooses. */
		onselect: (item: T) => void;
		/** Above the field, and its accessible name. */
		label?: string;
		/** In the empty field. */
		placeholder?: string;
		/** Help below the field, until a search says something there. */
		hint?: string;
		/** Any left out keep their English default. */
		labels?: Partial<SearchPickerLabels>;
		/** Less padding, for rows of controls. */
		compact?: boolean;
		/** For the whole field, label included. It fills its container unless this says otherwise. */
		class?: string;
	}
</script>

<script lang="ts" generics="T">
	/**
	 * A field that searches, then lists the results to choose one from: when the visitor presses
	 * Enter or the button, or as they type.
	 */
	import { tick } from 'svelte';
	import { anchored } from '../attachments/anchored.js';
	import { dismiss } from '../attachments/dismiss.js';
	import Button from './Button.svelte';
	import TextField from './TextField.svelte';

	const uid = $props.id();
	const fieldId = `${uid}-field`;
	const optionId = (index: number) => `${uid}-option-${index}`;

	let {
		search,
		searchOn = 'submit',
		delay = 300,
		minLength = 2,
		getKey,
		optionLabel,
		optionDetail,
		onselect,
		label,
		placeholder,
		hint,
		labels: givenLabels,
		compact = false,
		class: cls = ''
	}: SearchPickerProps<T> = $props();

	let labels: SearchPickerLabels = $derived({
		search: 'Search',
		noResults: 'Nothing found',
		error: 'The search failed',
		...givenLabels
	});

	let text = $state('');
	let results = $state<readonly T[]>([]);
	let open = $state(false);
	let active = $state(-1);
	let searching = $state(false);
	let message = $state('');
	/** Counts searches, so that a slow answer to an old one is dropped. */
	let asked = 0;
	let controller: AbortController | undefined;
	let timer: ReturnType<typeof setTimeout> | undefined;
	let list = $state<HTMLElement>();
	let typing = $derived(searchOn === 'input');

	const field = () => document.getElementById(fieldId) ?? undefined;

	/** Drops the search under way, if any, and the one waiting for a pause. */
	function stop() {
		clearTimeout(timer);
		controller?.abort();
		controller = undefined;
		asked++;
		searching = false;
	}

	$effect(() => stop);

	async function run() {
		const wanted = text.trim();
		if (!wanted || (typing && wanted.length < minLength)) return;
		stop();
		const ask = asked;
		controller = new AbortController();
		searching = true;
		message = '';
		// While typing, the last results stay until new ones come, so the list doesn't flicker.
		if (!typing) close();
		try {
			const found = await search(wanted, { signal: controller.signal });
			if (ask !== asked) return;
			results = found;
			if (found.length === 0) message = labels.noResults;
			else {
				open = true;
				active = 0;
			}
		} catch {
			if (ask === asked) message = labels.error;
		} finally {
			if (ask === asked) {
				searching = false;
				controller = undefined;
			}
		}
	}

	/** While typing: waits for a pause, and forgets results for text that is too short. */
	function typed() {
		if (!typing) return;
		stop();
		if (text.trim().length < minLength) {
			close();
			message = '';
		} else {
			timer = setTimeout(run, delay);
		}
	}

	function close() {
		open = false;
		active = -1;
	}

	function choose(index: number) {
		const item = results[index];
		if (item === undefined) return;
		stop();
		text = optionLabel(item);
		close();
		field()?.focus();
		onselect(item);
	}

	async function setActive(index: number) {
		active = Math.max(0, Math.min(results.length - 1, index));
		await tick();
		// jsdom has no scrollIntoView.
		list?.querySelector(`#${CSS.escape(optionId(active))}`)?.scrollIntoView?.({ block: 'nearest' });
	}

	function onkeydown(event: KeyboardEvent) {
		switch (event.key) {
			case 'Enter':
				if (open && active !== -1) choose(active);
				else void run();
				break;
			case 'Escape':
				// Else the field's own: a search field clears, a dialog around it closes.
				if (!open) return;
				close();
				event.stopPropagation();
				break;
			case 'ArrowDown':
			case 'ArrowUp':
				if (!open) {
					if (results.length === 0) return;
					open = true;
				}
				void setActive(active + (event.key === 'ArrowDown' ? 1 : -1));
				break;
			case 'Tab':
				close();
				return;
			default:
				return;
		}
		event.preventDefault();
	}
</script>

<div class={['base:w-full', cls]} {@attach dismiss(close)}>
	<TextField
		id={fieldId}
		bind:value={
			() => text,
			(next) => {
				text = String(next ?? '');
				typed();
			}
		}
		{label}
		{placeholder}
		hint={message ? undefined : hint}
		{compact}
		autocomplete="off"
		role="combobox"
		aria-label={label ? undefined : labels.search}
		aria-autocomplete={typing ? 'list' : 'none'}
		aria-expanded={open}
		aria-controls={open ? `${uid}-list` : undefined}
		aria-activedescendant={open && active !== -1 ? optionId(active) : undefined}
		{onkeydown}
	>
		{#snippet action()}
			{#if !typing}<Button
					variant="outlined"
					{compact}
					onclick={run}
					disabled={searching || !text.trim()}
					aria-busy={searching || undefined}
				>
					{labels.search}
				</Button>{/if}
		{/snippet}
	</TextField>
	<!-- Always there, so that screen readers notice when a search fills it. -->
	<p role="status" class="mt-1 text-xs text-fg-muted empty:hidden">{message}</p>

	{#if open}
		<!-- Pressing the mouse here must not take focus from the field. -->
		<div
			bind:this={list}
			id="{uid}-list"
			role="listbox"
			aria-label={label ?? labels.search}
			tabindex="-1"
			onmousedown={(event) => event.preventDefault()}
			class="flex max-h-80 w-max [scrollbar-width:thin] [scrollbar-color:var(--ui-line)_transparent] flex-col overflow-y-auto rounded-(--ui-radius-box) border-(length:--ui-border-width) border-(--ui-panel-border) bg-(--ui-surface-raised) p-1 text-sm text-fg [box-shadow:var(--ui-shadow-menu)] [backdrop-filter:var(--ui-panel-backdrop)]"
			{@attach anchored(field)}
		>
			{#each results as item, index (getKey(item))}
				{@const detail = optionDetail?.(item)}
				<button
					type="button"
					role="option"
					id={optionId(index)}
					tabindex="-1"
					aria-selected={index === active}
					onclick={() => choose(index)}
					onpointermove={() => (active = index)}
					class={[
						'flex w-full shrink-0 cursor-pointer scroll-my-1 items-baseline gap-2 rounded px-2 py-1.5 text-left',
						index === active && 'bg-surface-hover'
					]}
				>
					<span class="min-w-0 truncate">{optionLabel(item)}</span>
					{#if detail}
						<span aria-hidden="true" class="text-fg-muted">·</span>
						<span class="min-w-0 truncate text-fg-muted">{detail}</span>
					{/if}
				</button>
			{/each}
		</div>
	{/if}
</div>
