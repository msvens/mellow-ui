<script module lang="ts">
	import type { Snippet } from 'svelte';

	export interface CollapsibleProps {
		/** What is always shown, on the button. A chevron follows it. */
		summary: Snippet;
		/** What opening shows. */
		children: Snippet;
		/** Whether it is open. Bind it to open or close it from outside. */
		open?: boolean;
		/** Called when the visitor opens or closes it, with the new state. */
		ontoggle?: (open: boolean) => void;
		/** For the whole, summary and content. */
		class?: string;
	}
</script>

<script lang="ts">
	/**
	 * A row that opens to show more. Several that open one at a time are the app's: give each its
	 * own `open`, from one value.
	 */
	import { ChevronDown, Icon } from 'svelte-hero-icons';

	const uid = $props.id();

	let {
		summary,
		children,
		open = $bindable(false),
		ontoggle,
		class: cls = ''
	}: CollapsibleProps = $props();

	function toggle() {
		open = !open;
		ontoggle?.(open);
	}
</script>

<div class={['overflow-hidden soft:rounded-(--ui-radius-box)', cls]}>
	<button
		type="button"
		aria-expanded={open}
		aria-controls="{uid}-content"
		onclick={toggle}
		class="flex w-full cursor-pointer items-center gap-3 rounded-(--ui-radius-box) px-3 py-2 text-left text-sm transition-colors hover:bg-surface-hover focus-visible:outline-(length:--ui-focus-width) focus-visible:-outline-offset-(--ui-focus-width) focus-visible:outline-(--ui-focus-color)"
	>
		<span class="flex min-w-0 flex-1 items-center gap-2">{@render summary()}</span>
		<Icon
			src={ChevronDown}
			class={['size-4 shrink-0 text-fg-muted transition-transform', open && 'rotate-180']}
			aria-hidden="true"
		/>
	</button>
	<div id="{uid}-content" hidden={!open}>
		{#if open}{@render children()}{/if}
	</div>
</div>
