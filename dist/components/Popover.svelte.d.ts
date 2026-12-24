import type { Snippet } from 'svelte';
/** Spread these on the button in `trigger`. */
export interface PopoverTriggerProps {
    'aria-expanded': boolean;
    'aria-haspopup': 'dialog';
    'aria-controls': string | undefined;
    onclick: () => void;
}
export interface PopoverProps {
    /** What's in the panel. */
    children: Snippet;
    /** Names the panel for screen readers, e.g. "Legend" or the day it shows. */
    label: string;
    open?: boolean;
    /** The button that opens it. Spread the props it gets on that button. */
    trigger?: Snippet<[PopoverTriggerProps]>;
    /**
     * Instead of a `trigger`: an element elsewhere on the page to show the panel at, which the
     * app opens it from. Clicks in it don't close the panel.
     */
    anchor?: HTMLElement;
    /** Which edges line up: the left ones, or the right ones. */
    align?: 'start' | 'end';
    /** Called when the visitor closes it: Escape, a click outside, or focus moving away. */
    onclose?: () => void;
    /** For the panel, e.g. its width. */
    class?: string;
}
declare const Popover: import("svelte").Component<PopoverProps, {}, "open">;
type Popover = ReturnType<typeof Popover>;
export default Popover;
