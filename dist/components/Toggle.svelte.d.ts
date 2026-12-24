import type { HTMLInputAttributes } from 'svelte/elements';
/** Attributes other than these go to the input. Without a `label`, give an `aria-label`. */
export interface ToggleProps extends Omit<HTMLInputAttributes, 'type' | 'class' | 'checked'> {
    checked?: boolean;
    label?: string;
    /** Where the label goes: after the switch, or before it. */
    labelPosition?: 'end' | 'start';
    class?: string;
}
declare const Toggle: import("svelte").Component<ToggleProps, {}, "checked">;
type Toggle = ReturnType<typeof Toggle>;
export default Toggle;
