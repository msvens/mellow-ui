<script module lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';

	export interface RadioOption<T> {
		/** What `value` becomes when it is chosen. */
		value: T;
		/** Its text. */
		label: string;
		/** It can't be chosen. */
		disabled?: boolean;
	}

	/** Other attributes go to the group, where an `onchange` also works. */
	export interface RadioGroupProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		/** The choices, in order. */
		options: readonly RadioOption<T>[];
		/** The chosen option's value. Bind it. */
		value?: T;
		/** Above the options, and the group's accessible name. */
		label?: string;
		/** Name in a form. */
		name?: string;
		/** Options under each other, or side by side. */
		direction?: 'column' | 'row';
		/** None can be chosen. */
		disabled?: boolean;
		/** One must be chosen before a form is sent. */
		required?: boolean;
		/** For the group, label included. */
		class?: string;
	}
</script>

<script lang="ts" generics="T extends string | number">
	import { choiceLabel, focusOutline } from './field.js';

	const uid = $props.id();

	let {
		options,
		value = $bindable(),
		label,
		// The browser groups by name, so two groups must not share one by accident.
		name = uid,
		direction = 'column',
		disabled = false,
		required = false,
		class: cls = '',
		...rest
	}: RadioGroupProps<T> = $props();
</script>

<div
	role="radiogroup"
	aria-labelledby={label ? `${uid}-label` : undefined}
	aria-required={required || undefined}
	{...rest}
	class={cls}
>
	{#if label}
		<div id="{uid}-label" class="mb-2 text-xs text-fg-muted">{label}</div>
	{/if}
	<div class={['flex gap-2', direction === 'column' ? 'flex-col' : 'flex-wrap gap-x-5']}>
		{#each options as option (option.value)}
			<label class={[choiceLabel, 'text-fg']}>
				<!-- The dot is the input's own `::before`. -->
				<input
					type="radio"
					{name}
					{required}
					value={option.value}
					disabled={disabled || option.disabled}
					bind:group={value}
					class={[
						'grid size-5 shrink-0 cursor-[inherit] appearance-none place-content-center rounded-full border-2 border-fg-muted transition-colors checked:border-accent',
						'before:size-2.5 before:rounded-full before:bg-accent before:opacity-0 checked:before:opacity-100',
						focusOutline
					]}
				/>
				{option.label}
			</label>
		{/each}
	</div>
</div>
