import type { Attachment } from 'svelte/attachments';
/**
 * For a panel that is rendered while it is open. Shows it above everything else on
 * the page, so no scrolling box or dialog cuts it off, and keeps it at its anchor: below it, or
 * above when there is more room there. With
 * `matchWidth`, the panel is at least as wide as the anchor. When it fits on neither side, it
 * gets lower and scrolls, or without `shrink` covers the anchor. `align: 'end'` lines up its right
 * edge with the anchor's instead of its left. It never goes off the screen sideways.
 */
export declare function anchored(anchor: () => HTMLElement | undefined, { matchWidth, shrink, align }?: {
    matchWidth?: boolean;
    shrink?: boolean;
    align?: 'start' | 'end';
}): Attachment<HTMLElement>;
