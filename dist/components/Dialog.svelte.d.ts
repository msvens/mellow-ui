import type { Snippet } from 'svelte';
export type DialogSize = 'sm' | 'md' | 'lg' | 'xl';
export interface DialogProps {
    open: boolean;
    title: string;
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
    size?: DialogSize;
    /** Accessible name of the close button. */
    closeLabel?: string;
    class?: string;
}
declare const Dialog: import("svelte").Component<DialogProps, {}, "open">;
type Dialog = ReturnType<typeof Dialog>;
export default Dialog;
