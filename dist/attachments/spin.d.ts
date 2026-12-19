import type { Attachment } from 'svelte/attachments';
interface SpinOptions {
    /** The press became a drag. */
    onStart: () => void;
    /** Pixels moved since the last call; positive is rightwards. */
    onMove: (dx: number) => void;
    /** Drag ended, with the release velocity in pixels per ms (0 if held still first). */
    onEnd: (velocity: number) => void;
}
/**
 * Horizontal dragging with momentum, over content that is itself clickable.
 *
 * A press is left alone until it has travelled: links inside keep working,
 * and the click that follows a real drag is swallowed. `touch-action` leaves vertical scrolling and
 * pinching to the browser, which then cancels the pointer.
 *
 * ```svelte
 * <div {@attach spin({ onStart, onMove, onEnd })}>…</div>
 * ```
 */
export declare function spin({ onStart, onMove, onEnd }: SpinOptions): Attachment<HTMLElement>;
export {};
