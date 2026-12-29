<script module lang="ts">
	import type { Snippet } from 'svelte';

	export type DialogSize = 'sm' | 'md' | 'lg' | 'xl';

	export interface DialogProps {
		/** Whether it is showing. Bind it, or set it in `onclose`. */
		open: boolean;
		/** The heading, and the dialog's accessible name. */
		title: string;
		/** The content, between the title and the actions. */
		children: Snippet;
		/** Buttons along the bottom. Without them there is a close button at the top. */
		actions?: Snippet;
		/**
		 * The visitor wants to close it: with Escape, the close button or a click beside it. The app
		 * then sets `open`, or not, as when there are unsaved changes. Without this it just closes.
		 */
		onclose?: () => void;
		/**
		 * Makes the dialog a form, so that Enter and a `type="submit"` button in `actions` call this.
		 * The browser's own submit is already prevented.
		 */
		onsubmit?: (event: SubmitEvent) => void;
		/** The widest it gets: 24rem for `sm`, 28rem for `md`, 32rem for `lg`, 36rem for `xl`. */
		size?: DialogSize;
		/** Accessible name of the close button. */
		closeLabel?: string;
		/** For the dialog box. */
		class?: string;
	}
</script>

<script lang="ts">
	import { tick } from 'svelte';
	import { XMark } from 'svelte-hero-icons';
	import IconButton from './IconButton.svelte';
	import { openDialogs } from './openDialogs.svelte.js';

	let {
		open = $bindable(),
		title,
		children,
		actions,
		onclose,
		onsubmit,
		size = 'md',
		closeLabel = 'Close',
		class: cls = ''
	}: DialogProps = $props();

	const uid = $props.id();

	const widths: Record<DialogSize, string> = {
		sm: 'base:max-w-sm',
		md: 'base:max-w-md',
		lg: 'base:max-w-lg',
		xl: 'base:max-w-xl'
	};

	function requestClose() {
		if (onclose) onclose();
		else open = false;
	}

	function modal(node: HTMLDialogElement) {
		const opener = document.activeElement as HTMLElement | null;
		// jsdom has no modal dialogs.
		const show = () => {
			if (node.showModal) node.showModal();
			else node.setAttribute('open', '');
			openDialogs.add(node);
		};

		const oncancel = (event: Event) => {
			// Fields inside have events of this name too, such as a file input's.
			if (event.target !== node) return;
			event.preventDefault();
			requestClose();
		};
		// The browser closes it anyway on a second Escape, whatever the app wants.
		const onclosed = async (event: Event) => {
			if (event.target !== node || !node.isConnected) return;
			requestClose();
			await tick();
			if (node.isConnected && !node.open) show();
		};
		// Both press and release, so that selecting text and letting go outside doesn't close it.
		let pressedOutside = false;
		const onpointerdown = (event: PointerEvent) => (pressedOutside = event.target === node);
		const onclick = (event: MouseEvent) => {
			if (pressedOutside && event.target === node) requestClose();
		};

		node.addEventListener('cancel', oncancel);
		node.addEventListener('close', onclosed);
		node.addEventListener('pointerdown', onpointerdown);
		node.addEventListener('click', onclick);
		show();
		return () => {
			node.removeEventListener('close', onclosed);
			openDialogs.remove(node);
			node.close?.();
			// The browser only does this for a dialog that stays on the page.
			opener?.focus({ preventScroll: true });
		};
	}
</script>

{#if open}
	<!-- The padding is on the inside, so a click on the dialog itself is a click beside its content. -->
	<dialog
		aria-labelledby="{uid}-title"
		class={[
			'mellow-dialog m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-hidden rounded-(--ui-radius-box) border-(length:--ui-border-width) border-(--ui-panel-border) bg-(--ui-surface-raised) text-fg [box-shadow:var(--ui-shadow-dialog)] [backdrop-filter:var(--ui-panel-backdrop)] backdrop:bg-[var(--ui-backdrop,rgb(0_0_0/0.5))] backdrop:backdrop-blur-[var(--ui-backdrop-blur,0px)] open:flex',
			widths[size],
			cls
		]}
		{@attach modal}
	>
		<svelte:element
			this={onsubmit ? 'form' : 'div'}
			class="flex min-w-0 flex-1 flex-col"
			onsubmit={onsubmit
				? (event: SubmitEvent) => {
						event.preventDefault();
						onsubmit(event);
					}
				: undefined}
		>
			<header class="flex shrink-0 items-center justify-between gap-4 px-6 pt-5 pb-3">
				<h2
					id="{uid}-title"
					class="text-lg font-medium [letter-spacing:var(--ui-tracking,inherit)]"
				>
					{title}
				</h2>
				{#if !actions}
					<IconButton
						icon={XMark}
						title={closeLabel}
						size="small"
						onclick={requestClose}
						class="-mr-2"
					/>
				{/if}
			</header>
			<div class="min-h-0 flex-1 overflow-y-auto px-6 pt-1 pb-5 text-sm">
				{@render children()}
			</div>
			{#if actions}
				<footer class="flex shrink-0 flex-wrap justify-end gap-2 border-t border-line px-6 py-3">
					{@render actions()}
				</footer>
			{/if}
		</svelte:element>
	</dialog>
{/if}

<style>
	/* The page behind must not scroll. */
	:global(html:has(dialog.mellow-dialog[open])) {
		overflow: hidden;
	}
</style>
