<script module lang="ts">
	import type { Snippet } from 'svelte';

	/** Spread these on the button in `trigger`. */
	export interface PopoverTriggerProps {
		/** Whether the panel is open. */
		'aria-expanded': boolean;
		/** Says that it opens a dialog. */
		'aria-haspopup': 'dialog';
		/** The panel's id, while it is open. */
		'aria-controls': string | undefined;
		/** Opens or closes the panel. */
		onclick: () => void;
	}

	export interface PopoverProps {
		/** What's in the panel. */
		children: Snippet;
		/** Names the panel for screen readers, e.g. "Legend" or the day it shows. */
		label: string;
		/** Whether the panel is showing. Bind it to open it from code, as with `anchor`. */
		open?: boolean;
		/** The button that opens it. Spread the props it gets on that button. */
		trigger?: Snippet<[PopoverTriggerProps]>;
		/**
		 * Instead of a `trigger`: an element elsewhere on the page to show the panel at, which the
		 * app opens it from. Clicks in it don't close the panel.
		 */
		anchor?: HTMLElement;
		/** Which edges line up: the left ones, or the right ones. */
		align?: 'start' | 'end';
		/** Called when the visitor closes it: Escape, a click outside, or focus moving away. */
		onclose?: () => void;
		/** For the panel, e.g. its width. */
		class?: string;
	}
</script>

<script lang="ts">
	/**
	 * A panel at a button or at any element, above everything else on the page, for what is
	 * shown on request and closes on its own: a legend, a day's events. Focus goes into the panel,
	 * and Escape brings it back.
	 */
	import { tick } from 'svelte';
	import { anchored } from '../attachments/anchored.js';
	import { dismiss } from '../attachments/dismiss.js';

	const uid = $props.id();

	let {
		children,
		label,
		open = $bindable(false),
		trigger,
		anchor,
		align = 'start',
		onclose,
		class: cls = ''
	}: PopoverProps = $props();

	let wrap = $state<HTMLElement>();
	let panel = $state<HTMLElement>();
	let at = $derived(anchor ?? wrap);

	function close(reason: 'escape' | 'outside') {
		if (!open) return;
		open = false;
		onclose?.();
		if (reason === 'escape') {
			const back = anchor ?? wrap?.querySelector<HTMLElement>('button, a, [tabindex]');
			back?.focus({ preventScroll: true });
		}
	}

	function toggle() {
		open = !open;
	}

	$effect(() => {
		if (!open) return;
		void tick().then(() => panel?.focus({ preventScroll: true }));
	});

	function onkeydown(event: KeyboardEvent) {
		if (event.key !== 'Escape' || !open) return;
		close('escape');
		// Not for a dialog around it, which would close as well.
		event.stopPropagation();
	}

	let triggerProps: PopoverTriggerProps = $derived({
		'aria-expanded': open,
		'aria-haspopup': 'dialog',
		'aria-controls': open ? `${uid}-panel` : undefined,
		onclick: toggle
	});
</script>

<!-- Holds the trigger and the panel, so that focus and clicks in either keep it open. -->
<div
	role="presentation"
	class={trigger ? 'inline-block' : 'contents'}
	{onkeydown}
	{@attach dismiss(close, { also: () => anchor })}
>
	{#if trigger}
		<span bind:this={wrap} class="inline-flex">{@render trigger(triggerProps)}</span>
	{/if}
	<!-- Made again at a new anchor, so that it moves there. -->
	{#if open}{#key at}
			<div
				bind:this={panel}
				id="{uid}-panel"
				role="dialog"
				aria-label={label}
				tabindex="-1"
				class={[
					'overflow-y-auto border-(length:--ui-border-width) text-sm text-fg [box-shadow:var(--ui-shadow-menu)] outline-none',
					'[backdrop-filter:var(--ui-panel-backdrop)] base:w-64 base:rounded-(--ui-radius-box) base:border-(--ui-panel-border) base:bg-(--ui-surface-raised) base:p-3',
					cls
				]}
				{@attach anchored(() => at, { matchWidth: false, align })}
			>
				{@render children()}
			</div>
		{/key}{/if}
</div>
