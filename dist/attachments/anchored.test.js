import { describe, expect, it } from 'vitest';
import { anchored } from './anchored.js';
/** An anchor at 300–400 across and a panel 150 wide, on a page 1000 wide. */
function place(align, left = 300) {
    const anchor = document.createElement('button');
    anchor.getBoundingClientRect = () => ({ left, right: left + 100, top: 100, bottom: 130, width: 100, height: 30 });
    const panel = document.createElement('div');
    Object.defineProperty(panel, 'offsetWidth', { value: 150 });
    Object.defineProperty(document.documentElement, 'clientWidth', {
        value: 1000,
        configurable: true
    });
    document.body.append(anchor, panel);
    const cleanup = anchored(() => anchor, { matchWidth: false, align })(panel);
    const at = panel.style.left;
    if (typeof cleanup === 'function')
        cleanup();
    anchor.remove();
    panel.remove();
    return at;
}
describe('anchored', () => {
    it('lines up the left edges, or with align end the right ones', () => {
        expect(place('start')).toBe('300px');
        expect(place('end')).toBe('250px');
    });
    it('stays on the screen', () => {
        expect(place('end', 20)).toBe('8px');
        expect(place('start', 950)).toBe('842px');
    });
});
