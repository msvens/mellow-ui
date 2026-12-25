import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
export type NoticeTone = 'muted' | 'info' | 'success' | 'warning' | 'error';
/** A box that stands out, or a quiet line, e.g. for loading and empty states. */
export type NoticeVariant = 'box' | 'line';
/** Other attributes go to the element. */
export interface NoticeProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
    /** The message. It may hold links. */
    children: Snippet;
    /** `info` for a box, `muted` for a line, unless given. */
    tone?: NoticeTone;
    variant?: NoticeVariant;
    /** Where the text of a line goes. */
    align?: 'center' | 'start';
    /** For the box only. `false` leaves out the tone's icon. */
    icon?: boolean;
    /**
     * Read out when it appears or changes: for a message that comes while the page is open, such
     * as a failed save. A notice that is there from the start doesn't need it.
     */
    live?: boolean;
    /** For the box or line, e.g. its margin. */
    class?: string;
}
declare const Notice: import("svelte").Component<NoticeProps, {}, "">;
type Notice = ReturnType<typeof Notice>;
export default Notice;
