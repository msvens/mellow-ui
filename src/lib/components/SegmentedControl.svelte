<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { IconSource } from 'svelte-hero-icons';

	export interface SegmentedOption<T> {
		/** What `value` becomes when it is chosen. */
		value: T;
		/** Also the accessible name when there is an icon. */
		label: string;
		/** Shown instead of the label, which screen readers still get. */
		icon?: IconSource;
		/** Shown on hover. */
		title?: string;
		/** It can't be chosen. */
		disabled?: boolean;
	}

	/** One outline around all the options, or a chip for each. */
	export type SegmentedVariant = 'joined' | 'chips';

	export interface SegmentedControlProps<T> {
		/** The choices, in order. */
		options: readonly SegmentedOption<T>[];
		/** The chosen option's value. Bind it, or use `onchange`. */
		value?: T;
		/** Called when the visitor chooses an option, with its value. */
		onchange?: (value: T) => void;
		/** Names the group for screen readers, e.g. "Font size". */
		label: string;
		/**
		 * What an option shows, in place of its label or icon, e.g. an "A" in the size it stands for.
		 * Screen readers still read the label.
		 */
		option?: Snippet<[SegmentedOption<T>]>;
		variant?: SegmentedVariant;
		/** Name in a form. */
		name?: string;
		/** None can be chosen. */
		disabled?: boolean;
		/** For the group. */
		class?: string;
	}
</script>

<script lang="ts" generics="T extends string | number">
	/**
	 * One choice out of a few, all in view, that takes effect at once. Radio buttons underneath, so
	 * the arrow keys and forms work as with `RadioGroup`.
	 */
	import { Icon } from 'svelte-hero-icons';

	const uid = $props.id();

	let {
		options,
		value = $bindable(),
		onchange,
		label,
		option: content,
		variant = 'joined',
		// The browser groups by name, so two groups must not share one by accident.
		name = uid,
		disabled = false,
		class: cls = ''
	}: SegmentedControlProps<T> = $props();

	const looks: Record<SegmentedVariant, { group: string; option: string }> = {
		joined: {
			group:
				'inline-flex overflow-hidden border-(length:--ui-border-width) border-(--ui-field-border) base:rounded-(--ui-radius-field)',
			option: [
				'not-first:border-l-(length:--ui-border-width) not-first:border-(--ui-field-border)',
				'px-3 py-1.5 text-fg not-has-checked:hover:bg-surface-hover',
				'has-checked:bg-accent/(--ui-fill) has-checked:text-on-accent has-checked:rounded-(--ui-radius-chosen-joined)'
			].join(' ')
		},
		chips: {
			group: 'flex flex-wrap gap-1',
			option: [
				'rounded-(--ui-radius-field) has-checked:rounded-(--ui-radius-chosen) px-2.5 py-1 text-fg-muted not-has-checked:hover:bg-surface-hover hover:text-fg',
				'has-checked:bg-surface-hover has-checked:font-medium has-checked:text-fg'
			].join(' ')
		}
	};
</script>

<div role="radiogroup" aria-label={label} class={[looks[variant].group, cls]}>
	{#each options as option (option.value)}
		<label
			title={option.title}
			class={[
				'relative flex cursor-pointer items-center justify-center gap-1.5 text-xs leading-5 transition-[color,background-color,border-radius] duration-[var(--ui-duration),var(--ui-duration),var(--ui-duration-spring)] ease-[var(--ui-ease),var(--ui-ease),var(--ui-ease-spring)] select-none md:text-sm',
				'has-focus-visible:z-10 has-focus-visible:outline-(length:--ui-focus-width) has-focus-visible:-outline-offset-(--ui-focus-width) has-focus-visible:outline-(--ui-focus-color)',
				'has-disabled:cursor-not-allowed has-disabled:opacity-50',
				looks[variant].option
			]}
		>
			<input
				type="radio"
				{name}
				value={option.value}
				disabled={disabled || option.disabled}
				bind:group={value}
				onchange={() => onchange?.(option.value)}
				class="sr-only"
			/>
			{#if content}
				<span aria-hidden="true" class="flex items-center">{@render content(option)}</span>
				<span class="sr-only">{option.label}</span>
			{:else if option.icon}
				<Icon src={option.icon} class="size-4" aria-hidden="true" />
				<span class="sr-only">{option.label}</span>
			{:else}
				{option.label}
			{/if}
		</label>
	{/each}
</div>
