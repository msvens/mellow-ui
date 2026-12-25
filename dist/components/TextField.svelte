<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLInputAttributes, HTMLTextareaAttributes } from 'svelte/elements';
	import type { EitherAttributes } from './attributes.js';

	interface OwnProps {
		/** A number for `type="number"`. */
		value?: string | number | null;
		/** Above the field, and its accessible name. */
		label?: string;
		/** Help below the field. An error takes its place. */
		hint?: string;
		/** Says what is wrong, and marks the field as invalid. */
		error?: string;
		/** Less padding, for rows of controls. */
		compact?: boolean;
		/** A button beside the field, as tall as the field. */
		action?: Snippet;
		/** Whether a multi-line field can be made taller by dragging its corner. */
		resize?: 'vertical' | 'none';
		/** Accessible name of the clear button in a search field. */
		clearLabel?: string;
		/** For the whole field, label included. It fills its container unless this says otherwise. */
		class?: string;
	}

	/**
	 * With `rows` it is a multi-line field. Other attributes go to the element.
	 *
	 * `R` follows from `rows`, as `H` does in `ButtonProps`.
	 */
	export type TextFieldProps<R extends number | undefined = number | undefined> = OwnProps & {
		/** Makes it a multi-line field, this many lines tall. */
		rows?: R;
	} & ([R] extends [undefined]
			? Omit<HTMLInputAttributes, keyof OwnProps> & { rows?: undefined }
			: number extends R
				? EitherAttributes<HTMLInputAttributes, HTMLTextareaAttributes, keyof OwnProps | 'rows'>
				: Omit<HTMLTextareaAttributes, keyof OwnProps | 'rows'>);
</script>

<script lang="ts" generics="R extends number | undefined = undefined">
	import { Icon, MagnifyingGlass, XMark } from 'svelte-hero-icons';
	import { fieldBorder, fieldPaddingY, fieldShape, fieldText } from './field.js';

	let {
		value = $bindable(),
		label,
		hint,
		error,
		compact = false,
		action,
		clearLabel = 'Clear',
		class: cls = '',
		id,
		rows,
		resize = 'vertical',
		...rest
	}: TextFieldProps<R> = $props();

	// A plain `rest as …` is too complex for TypeScript.
	const loose = (props: object): unknown => props;
	let attributes = $derived(loose(rest));

	const uid = $props.id();
	let fieldId = $derived(id ?? uid);
	let search = $derived(
		rows === undefined && (attributes as HTMLInputAttributes).type === 'search'
	);
	let clearable = $derived(search && value !== undefined && value !== null && value !== '');

	let input = $state<HTMLInputElement>();

	function clear() {
		if (!input) return;
		input.value = '';
		// As if typed, so that both the binding and the app's `oninput` notice.
		input.dispatchEvent(new Event('input', { bubbles: true }));
		input.focus();
	}

	function onkeydown(event: KeyboardEvent & { currentTarget: EventTarget & HTMLInputElement }) {
		(attributes as HTMLInputAttributes).onkeydown?.(event);
		if (event.key !== 'Escape' || !clearable || event.defaultPrevented) return;
		// The first Escape clears. Only the next one may close a dialog around the field.
		event.preventDefault();
		event.stopPropagation();
		clear();
	}

	let shared = $derived({
		id: fieldId,
		'aria-invalid': error ? true : undefined,
		'aria-describedby': error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined
	} as const);

	let classes = $derived([
		'block w-full bg-(--ui-field-bg,transparent) transition-colors text-fg placeholder:text-fg-muted',
		'focus:outline-1 focus:-outline-offset-1',
		'disabled:cursor-not-allowed disabled:opacity-50',
		fieldText,
		fieldShape,
		fieldPaddingY(compact),
		search ? 'pr-8 pl-8 [&::-webkit-search-cancel-button]:hidden' : 'px-(--ui-field-px)',
		error
			? 'border-danger-line focus:outline-danger-line'
			: [fieldBorder, 'focus:border-(--ui-focus-color) focus:outline-(--ui-focus-color)']
	]);
</script>

<!-- `soft` gives way to any width in `class`. -->
<div class={['soft:w-full', cls]}>
	{#if label}
		<label for={fieldId} class="mb-1 block text-xs text-fg-muted">{label}</label>
	{/if}
	<div class="flex gap-2">
		<div class="relative grid min-w-0 flex-1">
			{#if rows !== undefined}
				<textarea
					{...attributes as HTMLTextareaAttributes}
					{...shared}
					{rows}
					bind:value
					class={[classes, resize === 'none' && 'resize-none']}></textarea>
			{:else}
				{#if search}
					<Icon
						src={MagnifyingGlass}
						class="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-fg-muted"
						aria-hidden="true"
					/>
				{/if}
				<input
					{...attributes as HTMLInputAttributes}
					{...shared}
					{onkeydown}
					bind:value
					bind:this={input}
					class={classes}
				/>
				{#if clearable}
					<button
						type="button"
						onclick={clear}
						aria-label={clearLabel}
						class="absolute top-1/2 right-1.5 -translate-y-1/2 cursor-pointer rounded p-1 text-fg-muted hover:text-fg focus-visible:outline-(length:--ui-focus-width) focus-visible:outline-(--ui-focus-color)"
					>
						<Icon src={XMark} class="size-4" aria-hidden="true" />
					</button>
				{/if}
			{/if}
		</div>
		{@render action?.()}
	</div>
	{#if error}
		<p id="{fieldId}-error" class="mt-1 text-xs text-danger-text">{error}</p>
	{:else if hint}
		<p id="{fieldId}-hint" class="mt-1 text-xs text-fg-muted">{hint}</p>
	{/if}
</div>
