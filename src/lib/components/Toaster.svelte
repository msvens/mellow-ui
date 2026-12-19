<script module lang="ts">
	export interface ToasterProps {
		/** Accessible name of the close buttons. */
		closeLabel?: string;
		/** To put it elsewhere, e.g. `top-auto bottom-6`. */
		class?: string;
	}
</script>

<script lang="ts">
	/** Shows what `toast` is given. Put one in the root layout. */
	import { toast } from '../stores/toast.svelte.js';
	import { openDialogs } from './openDialogs.svelte.js';
	import Toast from './Toast.svelte';

	let { closeLabel = 'Close', class: cls = '' }: ToasterProps = $props();

	/** While the mouse or the focus is on a message, none of them close. */
	let paused = $state(false);

	function raise(node: HTMLElement) {
		// Where Svelte put it, and will look for it.
		const home = node.parentElement!;

		$effect(() => {
			const host = openDialogs.top ?? home;
			if (node.parentElement !== host) {
				host.append(node);
				// The mouse isn't reported as leaving when the node moves.
				paused = false;
			}
			// Also above a dialog that isn't ours: the last one shown is on top.
			void toast.items.length;
			if ('showPopover' in node) {
				node.popover = 'manual';
				if (node.matches(':popover-open')) node.hidePopover();
				node.showPopover();
			}
		});
		return () => node.remove();
	}

	function close(id: number) {
		toast.dismiss(id);
		paused = false;
	}
</script>

<div class="contents">
	<!-- Always there, so that screen readers notice what is added. -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div
		aria-live="polite"
		onpointerenter={() => (paused = true)}
		onpointerleave={() => (paused = false)}
		onfocusin={() => (paused = true)}
		onfocusout={() => (paused = false)}
		class={[
			'pointer-events-none fixed z-60 flex w-[min(35.5rem,calc(100%-2rem))] flex-col items-end gap-2 overflow-visible bg-transparent',
			// `:where` gives way to `class`. All four, as browsers set them on a popover.
			'[:where(&)]:top-20 [:where(&)]:right-4 [:where(&)]:bottom-auto [:where(&)]:left-auto md:[:where(&)]:right-6',
			cls
		]}
		{@attach raise}
	>
		{#each toast.items as item (item.id)}
			<Toast {item} {paused} {closeLabel} onclose={() => close(item.id)} />
		{/each}
	</div>
</div>
