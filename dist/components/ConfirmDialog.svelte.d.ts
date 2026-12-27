import type { Snippet } from 'svelte';
import type { ButtonColor } from './Button.svelte';
/**
 * What SvelteKit's `enhance` from `$app/forms` is, as far as ConfirmDialog uses it. The library
 * can't import it, so the app passes it in.
 */
export type ConfirmEnhance = (form: HTMLFormElement, submit: () => (outcome: {
    result: {
        type: string;
    };
    update: () => Promise<void>;
}) => Promise<void>) => {
    destroy?: () => void;
} | void;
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
declare const ConfirmDialog: import("svelte").Component<ConfirmDialogProps, {}, "open">;
type ConfirmDialog = ReturnType<typeof ConfirmDialog>;
export default ConfirmDialog;
