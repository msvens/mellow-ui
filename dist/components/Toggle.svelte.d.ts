import type { HTMLInputAttributes } from 'svelte/elements';
/** Attributes other than these go to the input. Without a `label`, give an `aria-label`. */
export interface ToggleProps extends Omit<HTMLInputAttributes, 'type' | 'class' | 'checked'> {
    checked?: boolean;
    label?: string;
    class?: string;
}
declare const Toggle: import("svelte").Component<ToggleProps, {}, "checked">;
type Toggle = ReturnType<typeof Toggle>;
export default Toggle;
