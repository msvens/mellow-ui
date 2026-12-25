<script module lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';

	/** Attributes other than these go to the input. Without a `label`, give an `aria-label`. */
	export interface ToggleProps extends Omit<HTMLInputAttributes, 'type' | 'class' | 'checked'> {
		/** Whether it is on. Bind it, or use `onchange`. */
		checked?: boolean;
		/** Beside the switch, and its accessible name. */
		label?: string;
		/** Where the label goes: after the switch, or before it. */
		labelPosition?: 'end' | 'start';
		/** For the switch and label together. */
		class?: string;
	}
</script>

<script lang="ts">
	/** An on/off switch, for a setting that takes effect at once. */
	import { choiceLabel, focusOutline } from './field.js';

	let {
		checked = $bindable(false),
		label,
		labelPosition = 'end',
		class: cls = '',
		...rest
	}: ToggleProps = $props();
</script>

<label class={[choiceLabel, 'transition-colors soft:text-fg-muted has-checked:soft:text-fg', cls]}>
	{#if labelPosition === 'start'}{label}{/if}
	<!-- The knob is the input's own `::before`. -->
	<input
		{...rest}
		type="checkbox"
		role="switch"
		bind:checked
		class={[
			'relative h-5 w-9 shrink-0 cursor-[inherit] appearance-none rounded-full transition-colors',
			'bg-[color-mix(in_oklab,var(--ui-surface-hover),var(--ui-fg)_20%)] checked:bg-accent',
			'before:absolute before:top-0.5 before:left-0.5 before:size-4 before:rounded-full before:bg-white before:transition',
			'checked:before:translate-x-4 checked:before:bg-on-accent',
			focusOutline
		]}
	/>
	{#if labelPosition === 'end'}{label}{/if}
</label>
