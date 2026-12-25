import type { HTMLInputAttributes } from 'svelte/elements';
/** Attributes other than these go to the input. Without a `label`, give an `aria-label`. */
export interface CheckboxProps extends Omit<HTMLInputAttributes, 'type' | 'class' | 'checked'> {
    /** Whether it is ticked. Bind it, or use `onchange`. */
    checked?: boolean;
    /** Beside the box, and its accessible name. */
    label?: string;
    /** For the box and label together. */
    class?: string;
}
declare const Checkbox: import("svelte").Component<CheckboxProps, {}, "checked">;
type Checkbox = ReturnType<typeof Checkbox>;
export default Checkbox;
