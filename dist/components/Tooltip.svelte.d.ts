export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right' | 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';
export interface TooltipProps {
    /** The element the bubble is placed against. */
    anchor: HTMLElement | undefined;
    open: boolean;
    title: string;
    placement?: TooltipPlacement;
}
declare const Tooltip: import("svelte").Component<TooltipProps, {}, "">;
type Tooltip = ReturnType<typeof Tooltip>;
export default Tooltip;
