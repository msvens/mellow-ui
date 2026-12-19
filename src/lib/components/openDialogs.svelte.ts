import { untrack } from 'svelte';

/**
 * The open dialogs, the one on top last. A modal dialog blocks everything outside it, so `Toaster`
 * moves into it.
 */
class OpenDialogs {
	#nodes = $state.raw<HTMLDialogElement[]>([]);

	get top(): HTMLDialogElement | undefined {
		return this.#nodes.at(-1);
	}

	// Untracked, as these are called from attachments, which would otherwise run again.
	add(node: HTMLDialogElement) {
		untrack(() => (this.#nodes = [...this.#nodes.filter((other) => other !== node), node]));
	}

	remove(node: HTMLDialogElement) {
		untrack(() => (this.#nodes = this.#nodes.filter((other) => other !== node)));
	}
}

export const openDialogs = new OpenDialogs();
