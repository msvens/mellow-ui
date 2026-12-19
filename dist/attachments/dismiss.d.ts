import type { Attachment } from 'svelte/attachments';
/**
 * For an element holding a button and the panel it opens. Calls `close` on Escape, on a click
 * outside the element and when focus moves out of it.
 */
export declare function dismiss(close: (reason: 'escape' | 'outside') => void): Attachment<HTMLElement>;
