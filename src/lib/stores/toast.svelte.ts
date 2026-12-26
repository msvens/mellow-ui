import { untrack } from 'svelte';

export type ToastSeverity = 'success' | 'error' | 'warning' | 'info';

export interface ToastItem {
	id: number;
	message: string;
	severity: ToastSeverity;
	/** Milliseconds. 0 stays until closed. */
	duration: number;
}

export interface ToastOptions {
	/** Milliseconds until it closes by itself. 0 stays until closed. */
	duration?: number;
}

class Toasts {
	items = $state.raw<ToastItem[]>([]);
	#id = 0;

	#show(severity: ToastSeverity, message: string, { duration = 6000 }: ToastOptions = {}): number {
		const id = ++this.#id;
		// On a server this module is shared by all visitors, so nothing may be kept there.
		if (typeof window !== 'undefined') {
			// Untracked, or a toast shown in an effect would make the effect run again, without end.
			this.items = [...untrack(() => this.items), { id, message, severity, duration }];
		}
		return id;
	}

	success = (message: string, options?: ToastOptions) => this.#show('success', message, options);
	error = (message: string, options?: ToastOptions) => this.#show('error', message, options);
	warning = (message: string, options?: ToastOptions) => this.#show('warning', message, options);
	info = (message: string, options?: ToastOptions) => this.#show('info', message, options);

	/** Closes one, by the id it was given, or all of them. */
	dismiss = (id?: number) => {
		this.items = id === undefined ? [] : untrack(() => this.items).filter((item) => item.id !== id);
	};
}

/** Short messages in the corner, shown by `Toaster`. Call it from anywhere in the browser. */
export const toast = new Toasts();
