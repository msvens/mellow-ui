export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right' | 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';
export interface TooltipProps {
    /** The element the bubble is placed against. */
    anchor: HTMLElement | undefined;
    /** Whether the bubble shows. IconButton sets it on hover and focus. */
    open: boolean;
    /** The text in the bubble. */
    title: string;
    /** Where the bubble goes, against the anchor. */
    placement?: TooltipPlacement;
}
declare const Tooltip: import("svelte").Component<TooltipProps, {}, "">;
type Tooltip = ReturnType<typeof Tooltip>;
export default Tooltip;
