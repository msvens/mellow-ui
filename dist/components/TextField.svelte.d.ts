import type { Snippet } from 'svelte';
import type { HTMLInputAttributes, HTMLTextareaAttributes } from 'svelte/elements';
interface OwnProps {
    /** A number for `type="number"`. */
    value?: string | number | null;
    label?: string;
    /** Help below the field. An error takes its place. */
    hint?: string;
    /** Says what is wrong, and marks the field as invalid. */
    error?: string;
    /** Less padding, for rows of controls. */
    compact?: boolean;
    /** A button beside the field, as tall as the field. */
    action?: Snippet;
    /** Accessible name of the clear button in a search field. */
    clearLabel?: string;
    /** For the whole field, label included. It fills its container unless this says otherwise. */
    class?: string;
}
/** With `rows` it is a multi-line field. Other attributes go to the element. */
export type TextFieldProps = OwnProps & ((Omit<HTMLInputAttributes, keyof OwnProps> & {
    rows?: undefined;
}) | (Omit<HTMLTextareaAttributes, keyof OwnProps> & {
    rows: number;
}));
declare const TextField: import("svelte").Component<TextFieldProps, {}, "value">;
type TextField = ReturnType<typeof TextField>;
export default TextField;
