import { resolve } from '$app/paths';
import type { Photo } from '#lib';

export const PHOTO_COUNT = 120;

/** Generated pictures, see `[file]/+server.ts`. Real files, so that lazy loading can be seen. */
export const photos: Photo[] = Array.from({ length: PHOTO_COUNT }, (_, i) => ({
	id: `photo-${i + 1}`,
	href: `#photo-${i + 1}`,
	src: resolve('/photos/[file]', { file: `${i + 1}.svg` }),
	alt: `Generated landscape ${i + 1}`,
	duration: i % 7 === 3 ? 20 + i * 9 : undefined
}));
