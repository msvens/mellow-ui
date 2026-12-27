<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ButtonColor } from './Button.svelte';

	/**
	 * What SvelteKit's `enhance` from `$app/forms` is, as far as ConfirmDialog uses it. The library
	 * can't import it, so the app passes it in.
	 */
	export type ConfirmEnhance = (
		form: HTMLFormElement,
		submit: () => (outcome: {
			result: { type: string };
			update: () => Promise<void>;
		}) => Promise<void>
	) => { destroy?: () => void } | void;

	export interface ConfirmDialogProps {
		/** Whether it is showing. Closes itself after a confirm, or a cancel. */
		open?: boolean;
		/** The question, e.g. "Delete the album?". */
		title: string;
		/** What will happen. With `action`, any hidden inputs here are posted with the form. */
		children?: Snippet;
		/** The confirm button. */
		confirmLabel?: string;
		/** The confirm button while it works, e.g. "Deleting…". */
		busyLabel?: string;
		/** The cancel button. */
		cancelLabel?: string;
		/** The confirm button's colour: `error` for something that can't be undone. */
		color?: ButtonColor;
		/**
		 * Runs on confirm. While it runs, the buttons are disabled and the dialog stays open; it closes
		 * when it is done. If it fails, it stays open and the error goes to the console: tell the
		 * visitor inside `onconfirm`, e.g. with a toast.
		 */
		onconfirm?: () => unknown;
		/**
		 * Makes confirm post a form here instead, to a SvelteKit form action. The page reloads,
		 * unless `enhance` is given.
		 */
		action?: string;
		/**
		 * SvelteKit's `enhance` from `$app/forms`, to post `action` without a reload. The dialog
		 * closes once the action succeeds or redirects, and stays open after a failure.
		 */
		enhance?: ConfirmEnhance;
		/** Runs when it closes without a confirm. */
		oncancel?: () => void;
		/** For the dialog box. */
		class?: string;
	}
</script>

<script lang="ts">
	import { untrack } from 'svelte';
	import Button from './Button.svelte';
	import Dialog from './Dialog.svelte';

	/**
	 * A question before an action, with a confirm and a cancel button. Confirm either calls
	 * `onconfirm` or posts a real form to `action`.
	 */
	let {
		open = $bindable(false),
		title,
		children,
		confirmLabel = 'Confirm',
		busyLabel,
		cancelLabel = 'Cancel',
		color = 'primary',
		onconfirm,
		action,
		enhance,
		oncancel,
		class: cls = ''
	}: ConfirmDialogProps = $props();

	const formId = $props.id();
	let busy = $state(false);

	function cancel() {
		if (busy) return;
		open = false;
		oncancel?.();
	}

	async function confirm() {
		busy = true;
		try {
			await onconfirm?.();
			open = false;
		} catch (error) {
			console.error(error);
		} finally {
			busy = false;
		}
	}

	// An action can't be swapped once it is on the form, so the first `enhance` stays.
	const enhanceForm = untrack(() => enhance);
	function enhanced(form: HTMLFormElement) {
		const enhancement = enhanceForm?.(form, () => {
			busy = true;
			return async ({ result, update }) => {
				await update();
				busy = false;
				if (result.type === 'success' || result.type === 'redirect') open = false;
			};
		});
		return () => enhancement?.destroy?.();
	}
</script>

<Dialog bind:open {title} size="sm" onclose={cancel} class={cls}>
	{#if action}
		<form
			id={formId}
			method="POST"
			{action}
			onsubmit={() => {
				if (!enhanceForm) busy = true;
			}}
			{@attach enhanced}
		>
			<div class="text-fg-muted">{@render children?.()}</div>
		</form>
	{:else}
		<div class="text-fg-muted">{@render children?.()}</div>
	{/if}

	{#snippet actions()}
		<Button variant="outlined" disabled={busy} onclick={cancel}>{cancelLabel}</Button>
		{#if action}
			<Button type="submit" form={formId} {color} disabled={busy} aria-busy={busy || undefined}>
				{busy && busyLabel ? busyLabel : confirmLabel}
			</Button>
		{:else}
			<Button {color} disabled={busy} aria-busy={busy || undefined} onclick={confirm}>
				{busy && busyLabel ? busyLabel : confirmLabel}
			</Button>
		{/if}
	{/snippet}
</Dialog>
