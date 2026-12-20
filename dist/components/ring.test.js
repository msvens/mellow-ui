import { describe, it, expect } from 'vitest';
import { approach, fittingCards, parseRatio, ringRadius, slotItem, stepAngle, wrapIndex } from './ring.js';
describe('ring', () => {
    it('spaces the cards evenly', () => {
        expect(stepAngle(12)).toBe(30);
    });
    it('grows the radius with card size and gap', () => {
        // Four cards make a square: the radius is half a side.
        expect(ringRadius(100, 0, 4)).toBeCloseTo(50);
        expect(ringRadius(100, 20, 4)).toBeCloseTo(60);
    });
    it('has no radius for one or two cards, which have no neighbours at an angle', () => {
        expect(ringRadius(100, 10, 1)).toBe(0);
        expect(ringRadius(100, 10, 2)).toBe(0);
    });
    it.each([
        [260, 260, 14, 14],
        [190, 190, 10, 10],
        [208, 260, 14, 17],
        [152, 190, 10, 12],
        [390, 260, 14, 10]
    ])('fits cards of %i × %i where %i square ones were: %i', (width, height, cards, expected) => {
        expect(fittingCards(width, height, 16, cards)).toBe(expected);
    });
    it('keeps the ring about as wide when the cards get narrower', () => {
        const square = ringRadius(260, 16, 14);
        const portrait = ringRadius(208, 16, fittingCards(208, 260, 16, 14));
        expect(Math.abs(portrait / square - 1)).toBeLessThan(0.03);
    });
    it.each([
        [0.8, 0.8],
        ['4 / 5', 0.8],
        ['4/5', 0.8],
        ['1.5', 1.5],
        ['auto', 1],
        ['4 / 0', 1],
        ['', 1],
        [-1, 1]
    ])('reads the ratio %j as %d', (ratio, expected) => {
        expect(parseRatio(ratio)).toBe(expected);
    });
    it.each([0, 7, -13, 1000])('fills the ring with consecutive items around %i', (front) => {
        const slots = 12;
        const items = Array.from({ length: slots }, (_, s) => slotItem(s, front, slots)).sort((a, b) => a - b);
        expect(items).toContain(front);
        items.forEach((item, i) => expect(item).toBe(items[0] + i));
        expect(Math.max(...items.map((i) => Math.abs(i - front)))).toBe(slots / 2);
    });
    it('changes only the card at the back when the ring advances by one', () => {
        const slots = 12;
        const changed = Array.from({ length: slots }, (_, s) => s).filter((s) => slotItem(s, 5, slots) !== slotItem(s, 6, slots));
        expect(changed).toHaveLength(1);
        expect(Math.abs(slotItem(changed[0], 6, slots) - 6)).toBe(slots / 2);
    });
    it('wraps items around the list in both directions', () => {
        expect(wrapIndex(10, 10)).toBe(0);
        expect(wrapIndex(-1, 10)).toBe(9);
        expect(wrapIndex(-10, 10)).toBe(0);
    });
    it('approaches the target regardless of frame rate', () => {
        const once = approach(1, 0, 32, 100);
        const twice = approach(approach(1, 0, 16, 100), 0, 16, 100);
        expect(twice).toBeCloseTo(once);
        expect(once).toBeLessThan(1);
    });
});
