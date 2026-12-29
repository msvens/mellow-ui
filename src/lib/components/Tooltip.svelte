<script module lang="ts">
	export type TooltipPlacement =
		'top' | 'bottom' | 'left' | 'right' | 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';

	export interface TooltipProps {
		/** The element the bubble is placed against. */
		anchor: HTMLElement | undefined;
		/** Whether the bubble shows. IconButton sets it on hover and focus. */
		open: boolean;
		/** The text in the bubble. */
		title: string;
		/** Where the bubble goes, against the anchor. */
		placement?: TooltipPlacement;
	}
</script>

<script lang="ts">
	/**
	 * Only the bubble. The trigger (e.g. `IconButton`'s `<button>`) owns the hover and focus events
	 * and says when it is `open`, so no wrapper element has to listen for them.
	 *
	 * `position: fixed`, so a parent's `overflow` cannot clip it. Measured once in the DOM so short
	 * labels centre, and clamped so a trigger near the edge keeps its bubble on screen.
	 */
	let { anchor, open, title, placement = 'bottom' }: TooltipProps = $props();

	const GAP = 4;
	/** Keep this far from the viewport edge. */
	const MARGIN = 8;

	let bubble = $state<HTMLDivElement | null>(null);
	let pos = $state<{ top?: number; left?: number; right?: number } | null>(null);

	const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

	$effect(() => {
		if (!open || !bubble || !anchor) {
			pos = null;
			return;
		}
		const r = anchor.getBoundingClientRect();
		const w = bubble.offsetWidth;
		const h = bubble.offsetHeight;
		const maxLeft = window.innerWidth - w - MARGIN;
		const maxTop = window.innerHeight - h - MARGIN;

		switch (placement) {
			case 'top':
				pos = { top: r.top - h - GAP, left: clamp(r.left + (r.width - w) / 2, MARGIN, maxLeft) };
				break;
			case 'bottom':
				pos = { top: r.bottom + GAP, left: clamp(r.left + (r.width - w) / 2, MARGIN, maxLeft) };
				break;
			case 'left':
				pos = { top: clamp(r.top + (r.height - h) / 2, MARGIN, maxTop), left: r.left - w - GAP };
				break;
			case 'right':
				pos = { top: clamp(r.top + (r.height - h) / 2, MARGIN, maxTop), left: r.right + GAP };
				break;
			case 'bottom-left':
				pos = { top: r.bottom + GAP, right: window.innerWidth - r.right };
				break;
			case 'bottom-right':
				pos = { top: r.bottom + GAP, left: r.left };
				break;
			case 'top-left':
				pos = { top: r.top - h - GAP, right: window.innerWidth - r.right };
				break;
			case 'top-right':
				pos = { top: r.top - h - GAP, left: r.left };
				break;
		}
	});

	let style = $derived(
		pos
			? [
					pos.top !== undefined ? `top: ${pos.top}px` : '',
					pos.left !== undefined ? `left: ${pos.left}px` : '',
					pos.right !== undefined ? `right: ${pos.right}px` : ''
				]
					.filter(Boolean)
					.join('; ')
			: ''
	);
</script>

{#if open && title}
	<!-- Rendered (to measure) but invisible until positioned, to avoid a first-frame flash. -->
	<div
		bind:this={bubble}
		role="tooltip"
		class="pointer-events-none fixed z-[9999] w-max max-w-[min(20rem,calc(100vw-16px))] rounded-(--ui-radius-field) bg-[#616161]/(--ui-fill) px-2 py-1 text-xs text-white [box-shadow:var(--ui-shadow-menu)] [backdrop-filter:var(--ui-panel-backdrop)] transition-opacity duration-[calc(var(--ui-duration)/2)] {pos
			? 'opacity-100'
			: 'opacity-0'}"
		{style}
	>
		{title}
	</div>
{/if}
