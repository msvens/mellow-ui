import { flushSync } from 'svelte';
import { vi } from 'vitest';

/**
 * Drives a carousel's animation by hand: jsdom has no layout, so nothing is ever on screen by
 * itself. Undo with `vi.unstubAllGlobals()`.
 */
export function stubAnimation({ reducedMotion = false, phone = false } = {}) {
	let frames: FrameRequestCallback[] = [];
	let now = 0;
	const observers = new Set<(visible: boolean) => void>();

	vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
		frames.push(cb);
		return cb;
	});
	vi.stubGlobal('cancelAnimationFrame', (id: unknown) => {
		frames = frames.filter((cb) => cb !== id);
	});
	vi.stubGlobal('matchMedia', (query: string) =>
		Object.assign(new EventTarget(), {
			matches: query.includes('reduced-motion') ? reducedMotion : phone
		})
	);
	vi.stubGlobal(
		'IntersectionObserver',
		class {
			notify: (visible: boolean) => void;
			constructor(cb: (entries: { isIntersecting: boolean }[]) => void) {
				this.notify = (isIntersecting) => cb([{ isIntersecting }]);
			}
			observe() {
				observers.add(this.notify);
				this.notify(true);
			}
			disconnect() {
				observers.delete(this.notify);
			}
		}
	);

	return {
		pending: () => frames.length,
		setVisible: (visible: boolean) => observers.forEach((notify) => notify(visible)),
		run(ms: number) {
			flushSync();
			for (let t = 0; t < ms; t += 16) {
				now += 16;
				const due = frames;
				frames = [];
				due.forEach((cb) => cb(now));
				flushSync();
			}
		}
	};
}
