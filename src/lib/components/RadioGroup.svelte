<script module lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';

	export interface RadioOption<T> {
		value: T;
		label: string;
		disabled?: boolean;
	}

	/** Other attributes go to the group, where an `onchange` also works. */
	export interface RadioGroupProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		options: readonly RadioOption<T>[];
		value?: T;
		label?: string;
		/** Name in a form. */
		name?: string;
		direction?: 'column' | 'row';
		disabled?: boolean;
		required?: boolean;
		class?: string;
	}
</script>

<script lang="ts" generics="T extends string | number">
	import { choiceLabel, fieldBorder, focusOutline } from './field.js';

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
				<!-- A thick border leaves the dot in the middle. -->
				<input
					type="radio"
					{name}
					{required}
					value={option.value}
					disabled={disabled || option.disabled}
					bind:group={value}
					class={[
						'size-4 shrink-0 cursor-[inherit] appearance-none rounded-full border bg-transparent',
						'checked:border-5 checked:border-accent checked:bg-on-accent',
						fieldBorder,
						focusOutline
					]}
				/>
				{option.label}
			</label>
		{/each}
	</div>
</div>
