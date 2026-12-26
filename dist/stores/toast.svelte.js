import { untrack } from 'svelte';
class Toasts {
    items = $state.raw([]);
    #id = 0;
    #show(severity, message, { duration = 6000 } = {}) {
        const id = ++this.#id;
        // On a server this module is shared by all visitors, so nothing may be kept there.
        if (typeof window !== 'undefined') {
            // Untracked, or a toast shown in an effect would make the effect run again, without end.
            this.items = [...untrack(() => this.items), { id, message, severity, duration }];
        }
        return id;
    }
    success = (message, options) => this.#show('success', message, options);
    error = (message, options) => this.#show('error', message, options);
    warning = (message, options) => this.#show('warning', message, options);
    info = (message, options) => this.#show('info', message, options);
    /** Closes one, by the id it was given, or all of them. */
    dismiss = (id) => {
        this.items = id === undefined ? [] : untrack(() => this.items).filter((item) => item.id !== id);
    };
}
/** Short messages in the corner, shown by `Toaster`. Call it from anywhere in the browser. */
export const toast = new Toasts();
