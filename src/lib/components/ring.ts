/**
 * The maths behind the carousel, kept free of the DOM.
 *
 * The ring has a fixed number of *slots* (the cards in the DOM), each at a fixed angle. The
 * carousel's `position` is measured in cards: at 3 the fourth one faces the viewer, at 3.5
 * the view is halfway to the fifth. It grows without bound in both directions, and an *item* is a
 * whole position, so items wrap around the list via `wrapIndex`.
 */

/** Degrees between two neighbouring cards. */
export function stepAngle(slots: number): number {
	return 360 / slots;
}

/** Ring radius in pixels at which cards `width` pixels wide sit edge to edge, `gap` pixels apart. */
export function ringRadius(width: number, gap: number, slots: number): number {
	if (slots <= 2) return 0;
	return (width + gap) / (2 * Math.tan(Math.PI / slots));
}

/**
 * How many cards of `width` fill a ring as wide as one of `cards` square cards of `height`. Narrow
 * cards leave room for more, so the ring keeps its size and only the cards change shape.
 */
export function fittingCards(width: number, height: number, gap: number, cards: number): number {
	const radius = ringRadius(height, gap, cards);
	return Math.max(3, Math.round(Math.PI / Math.atan((width + gap) / (2 * radius))));
}

/** Width divided by height, from a number or CSS text such as `4 / 5`. Square if it is neither. */
export function parseRatio(ratio: number | string): number {
	const [width, height = 1] = String(ratio).split('/').map(Number);
	const value = width / height;
	return value > 0 && Number.isFinite(value) ? value : 1;
}

/**
 * The item a slot shows while `front` faces the viewer: the one nearest to `front` among those
 * the slot can hold. It therefore changes only when the slot is at the back of the ring.
 */
export function slotItem(slot: number, front: number, slots: number): number {
	return slot + slots * Math.round((front - slot) / slots);
}

/** Index into a list of `count` entries for any item, negative ones included. */
export function wrapIndex(item: number, count: number): number {
	return ((item % count) + count) % count;
}

/** Move `value` towards `target`, covering ~63% of the distance every `tau` ms. */
export function approach(value: number, target: number, dt: number, tau: number): number {
	return target + (value - target) * Math.exp(-dt / tau);
}
