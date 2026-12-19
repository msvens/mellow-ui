export interface Photo {
    id: string;
    /** Where a click goes. */
    href: string;
    /** A thumbnail, ideally around 400px. */
    src: string;
    alt: string;
    /** For large carousel cards. Falls back to `src`. */
    srcLarge?: string;
    /** Length in seconds, for a video. Shows a badge. */
    duration?: number;
}
/** `1:05`, or `1:02:05` from an hour up. */
export declare function formatDuration(seconds: number): string;
