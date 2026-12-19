import type { HTMLInputAttributes } from 'svelte/elements';
/** Attributes other than these go to the input. Without a `label`, give an `aria-label`. */
export interface CheckboxProps extends Omit<HTMLInputAttributes, 'type' | 'class' | 'checked'> {
    checked?: boolean;
    label?: string;
    class?: string;
}
declare const Checkbox: import("svelte").Component<CheckboxProps, {}, "checked">;
type Checkbox = ReturnType<typeof Checkbox>;
export default Checkbox;
