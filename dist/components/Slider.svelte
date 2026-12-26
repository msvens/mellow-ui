<script module lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';

	/**
	 * Other attributes go to the input, `oninput` and `onchange` among them. Without a `label`, give
	 * an `aria-label`.
	 */
	export interface SliderProps extends Omit<
		HTMLInputAttributes,
		'type' | 'class' | 'value' | 'min' | 'max' | 'step' | 'children'
	> {
		/** Bind it. It changes while the visitor drags, as `oninput` is called. */
		value?: number;
		/** The lowest value. */
		min?: number;
		/** The highest value. */
		max?: number;
		/** What a value is a multiple of, from `min`. The arrow keys move this far. */
		step?: number;
		/** Above the slider, and its accessible name. */
		label?: string;
		/** Help below the slider, read out with it. */
		hint?: string;
		/**
		 * Text for a value, e.g. `40%` or `Off`. Shown beside the slider and read out in place of the
		 * number. `String` shows the number itself.
		 */
		valueText?: (value: number) => string;
		/** Under the start of the track, e.g. "Peak". */
		startLabel?: string;
		/** Under the end of the track, e.g. "Longevity". */
		endLabel?: string;
		/** Faded, for a setting that is switched off, but it can still be moved. */
		inactive?: boolean;
		/** For the whole, label included. It fills its container unless this says otherwise. */
		class?: string;
	}
</script>

<script lang="ts">
	/** A slider, for a number in a range that is tried by feel: a weight, a volume, a size. */
	import { fieldText, focusOutline } from './field.js';

	let {
		value = $bindable(),
		min = 0,
		max = 100,
		step = 1,
		label,
		hint,
		valueText,
		startLabel,
		endLabel,
		inactive = false,
		class: cls = '',
		id,
		...rest
	}: SliderProps = $props();

	const uid = $props.id();
	let inputId = $derived(id ?? uid);

	// The input's own value until the app gives one, as a range input starts in the middle.
	let shown = $derived(value ?? (min + max) / 2);
	// How much of the track is filled, for the accent part of its background.
	let fill = $derived(
		max > min ? ((Math.min(max, Math.max(min, shown)) - min) / (max - min)) * 100 : 0
	);
	let text = $derived(valueText?.(shown));
	let ends = $derived(Boolean(startLabel || endLabel));
</script>

<!-- `soft` gives way to any width in `class`. -->
<div class={['soft:w-full', fieldText, cls]}>
	{#if label || text !== undefined}
		<div class="mb-1 flex items-baseline justify-between gap-2">
			{#if label}<label for={inputId} class="text-xs text-fg-muted">{label}</label>{/if}
			{#if text !== undefined}
				<!-- Screen readers get it from aria-valuetext. -->
				<span
					aria-hidden="true"
					class={['ml-auto tabular-nums', inactive ? 'text-fg-muted' : 'text-fg']}
				>
					{text}
				</span>
			{/if}
		</div>
	{/if}
	<input
		{...rest}
		id={inputId}
		type="range"
		{min}
		{max}
		{step}
		bind:value
		aria-valuetext={text}
		aria-describedby={[
			startLabel && `${inputId}-start`,
			endLabel && `${inputId}-end`,
			hint && `${inputId}-hint`
		]
			.filter(Boolean)
			.join(' ') || undefined}
		style:--fill="{fill}%"
		class={[
			'block h-6 w-full cursor-pointer appearance-none rounded-(--ui-radius-icon) bg-transparent transition-opacity max-md:h-8',
			'disabled:cursor-not-allowed disabled:opacity-50',
			inactive && 'opacity-50',
			focusOutline,
			// Chrome and Safari: the track, filled with the accent up to the thumb, and the thumb.
			'[&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded-(--ui-radius-icon)',
			'[&::-webkit-slider-runnable-track]:bg-[linear-gradient(to_right,var(--ui-accent)_var(--fill),color-mix(in_oklab,var(--ui-surface-hover),var(--ui-fg)_20%)_var(--fill))]',
			'[&::-webkit-slider-thumb]:-mt-1.5 [&::-webkit-slider-thumb]:box-border [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-(--ui-radius-icon) [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-surface [&::-webkit-slider-thumb]:bg-accent [&::-webkit-slider-thumb]:shadow',
			// Bigger to touch on phones.
			'max-md:[&::-webkit-slider-thumb]:-mt-2.5 max-md:[&::-webkit-slider-thumb]:size-6',
			// Firefox: the same, with its own pseudo-elements.
			'[&::-moz-range-track]:h-1 [&::-moz-range-track]:rounded-(--ui-radius-icon) [&::-moz-range-track]:bg-[color-mix(in_oklab,var(--ui-surface-hover),var(--ui-fg)_20%)]',
			'[&::-moz-range-progress]:h-1 [&::-moz-range-progress]:rounded-(--ui-radius-icon) [&::-moz-range-progress]:bg-accent',
			'[&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-(--ui-radius-icon) [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-surface [&::-moz-range-thumb]:bg-accent [&::-moz-range-thumb]:shadow',
			'max-md:[&::-moz-range-thumb]:size-6'
		]}
	/>
	{#if ends}
		<!-- Read out with the slider, so that its two ends mean something to screen readers too. -->
		<div class="mt-0.5 flex justify-between gap-2 text-xs text-fg-muted">
			<span id="{inputId}-start">{startLabel}</span><span id="{inputId}-end">{endLabel}</span>
		</div>
	{/if}
	{#if hint}
		<p id="{inputId}-hint" class="mt-1 text-xs text-fg-muted">{hint}</p>
	{/if}
</div>
