<script module lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';

	/** Attributes other than these go to the input. Without a `label`, give an `aria-label`. */
	export interface CheckboxProps extends Omit<HTMLInputAttributes, 'type' | 'class' | 'checked'> {
		/** Whether it is ticked. Bind it, or use `onchange`. */
		checked?: boolean;
		/** Beside the box, and its accessible name. */
		label?: string;
		/** For the box and label together. */
		class?: string;
	}
</script>

<script lang="ts">
	/** A box to tick. */
	import { choiceLabel, fieldBorder, focusOutline } from './field.js';

	let { checked = $bindable(false), label, class: cls = '', ...rest }: CheckboxProps = $props();
</script>

<label class={[choiceLabel, 'base:text-fg', cls]}>
	<span class="relative size-4 shrink-0">
		<input
			{...rest}
			type="checkbox"
			bind:checked
			class={[
				'peer block size-4 cursor-[inherit] appearance-none rounded-[min(var(--ui-radius-selector),0.375rem)] border-(length:--ui-border-width) bg-(--ui-field-bg,transparent)',
				'checked:border-accent checked:bg-accent/(--ui-fill)',
				fieldBorder,
				focusOutline
			]}
		/>
		<svg
			viewBox="0 0 16 16"
			aria-hidden="true"
			class="pointer-events-none absolute inset-0 fill-none stroke-on-accent stroke-2 opacity-0 peer-checked:opacity-100"
		>
			<path d="m4 8.5 2.5 2.5L12 5.5" />
		</svg>
	</span>
	{label}
</label>
