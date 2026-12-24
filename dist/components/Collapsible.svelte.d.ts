import type { Snippet } from 'svelte';
export interface CollapsibleProps {
    /** What is always shown, on the button. A chevron follows it. */
    summary: Snippet;
    /** What opening shows. */
    children: Snippet;
    open?: boolean;
    /** Called when the visitor opens or closes it, with the new state. */
    ontoggle?: (open: boolean) => void;
    /** For the whole, summary and content. */
    class?: string;
}
declare const Collapsible: import("svelte").Component<CollapsibleProps, {}, "open">;
type Collapsible = ReturnType<typeof Collapsible>;
export default Collapsible;
