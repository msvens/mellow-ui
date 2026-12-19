import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
import type { IconSource } from 'svelte-hero-icons';
import type { TooltipPlacement } from './Tooltip.svelte';
export type IconButtonSize = 'small' | 'medium' | 'large';
interface OwnProps {
    icon?: IconSource;
    /** Content that is not an icon, such as an emoji flag. */
    children?: Snippet;
    /** Tooltip text, and the accessible name unless `aria-label` is given. */
    title: string;
    onclick?: (event: MouseEvent) => void;
    /** For buttons only; a link can't be disabled. */
    disabled?: boolean;
    tooltipPlacement?: TooltipPlacement;
    /** Milliseconds of hover or focus before the tooltip shows. */
    delay?: number;
    size?: IconButtonSize;
    /** Any CSS colour, for a button on top of an image. The icon then inherits its colour. */
    background?: string;
    class?: string;
}
type Taken = keyof OwnProps | 'style' | 'onmouseenter' | 'onmouseleave' | 'onfocus' | 'onblur';
/** With `href` it is a link that looks like a button. Other attributes go to the element. */
export type IconButtonProps = OwnProps & ((Omit<HTMLButtonAttributes, Taken> & {
    href?: undefined;
}) | (Omit<HTMLAnchorAttributes, Taken> & {
    href: string;
}));
declare const IconButton: import("svelte").Component<IconButtonProps, {}, "">;
type IconButton = ReturnType<typeof IconButton>;
export default IconButton;
