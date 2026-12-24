import type { Attachment } from 'svelte/attachments';
/**
 * For an element holding a button and the panel it opens. Calls `close` on Escape, on a click
 * outside the element and when focus moves out of it. `also` gives elements that count as inside,
 * such as what a panel is anchored to when that is elsewhere on the page.
 */
export declare function dismiss(close: (reason: 'escape' | 'outside') => void, { also }?: {
    also?: () => Node | null | undefined;
}): Attachment<HTMLElement>;
