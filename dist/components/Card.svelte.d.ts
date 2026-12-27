import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface OwnProps {
    /** What is in it. */
    children: Snippet;
    /** The element, e.g. `section` or `li` for a list of cards. */
    as?: 'div' | 'section' | 'article' | 'li';
    /** For the box. Its corners, line, colours and padding give way to these, e.g. `p-8`. */
    class?: string;
}
/** Other attributes go to the box. */
export type CardProps = OwnProps & Omit<HTMLAttributes<HTMLElement>, keyof OwnProps>;
declare const Card: import("svelte").Component<CardProps, {}, "">;
type Card = ReturnType<typeof Card>;
export default Card;
