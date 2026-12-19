/**
 * The maths behind the carousel, kept free of the DOM.
 *
 * The ring has a fixed number of *slots* (the cards in the DOM), each at a fixed angle. The
 * carousel's `position` is measured in cards: at 3 the fourth one faces the viewer, at 3.5
 * the view is halfway to the fifth. It grows without bound in both directions, and an *item* is a
 * whole position, so items wrap around the list via `wrapIndex`.
 */
/** Degrees between two neighbouring cards. */
export function stepAngle(slots) {
    return 360 / slots;
}
/** Ring radius in pixels at which cards of `size` sit edge to edge, `gap` pixels apart. */
export function ringRadius(size, gap, slots) {
    if (slots <= 2)
        return 0;
    return (size + gap) / (2 * Math.tan(Math.PI / slots));
}
/**
 * The item a slot shows while `front` faces the viewer: the one nearest to `front` among those
 * the slot can hold. It therefore changes only when the slot is at the back of the ring.
 */
export function slotItem(slot, front, slots) {
    return slot + slots * Math.round((front - slot) / slots);
}
/** Index into a list of `count` entries for any item, negative ones included. */
export function wrapIndex(item, count) {
    return ((item % count) + count) % count;
}
/** Move `value` towards `target`, covering ~63% of the distance every `tau` ms. */
export function approach(value, target, dt, tau) {
    return target + (value - target) * Math.exp(-dt / tau);
}
