import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
export type BadgeTone = 'muted' | 'info' | 'success' | 'warning' | 'error';
export type BadgeVariant = 'tinted' | 'solid' | 'outlined';
interface OwnProps {
    /** The text. */
    children: Snippet;
    /** What it says about its thing. Colours for other things, e.g. categories, go in `class`. */
    tone?: BadgeTone;
    /** `tinted` for labels, `solid` to stand out, e.g. a count, `outlined` for quiet tags. */
    variant?: BadgeVariant;
    /** Read out in place of the text, e.g. "2 need attention" for a count of 2. */
    label?: string;
    /** More about it, on hover and focus. The badge can then be focused, and shows an ⓘ. */
    tooltip?: string;
    /** For the badge. Its colours, corners, padding, text size and weight give way to these. */
    class?: string;
}
/** Other attributes go to the badge. */
export type BadgeProps = OwnProps & Omit<HTMLAttributes<HTMLElement>, keyof OwnProps>;
declare const Badge: import("svelte").Component<BadgeProps, {}, "">;
type Badge = ReturnType<typeof Badge>;
export default Badge;
