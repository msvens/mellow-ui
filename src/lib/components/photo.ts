export interface Photo {
	/** Unique among the photos. */
	id: string;
	/** Where a click goes. */
	href: string;
	/** A thumbnail, ideally around 400px. */
	src: string;
	/** Says what is in the photo, for screen readers. */
	alt: string;
	/** For large carousel cards. Falls back to `src`. */
	srcLarge?: string;
	/** Length in seconds, for a video. Shows a badge. */
	duration?: number;
}

/** `1:05`, or `1:02:05` from an hour up. */
export function formatDuration(seconds: number): string {
	const total = Math.max(0, Math.floor(seconds));
	const h = Math.floor(total / 3600);
	const m = Math.floor((total % 3600) / 60);
	const s = String(total % 60).padStart(2, '0');
	return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
}
