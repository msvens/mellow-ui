import { fireEvent, render, screen } from '@testing-library/svelte';
import { createRawSnippet, flushSync } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Carousel from './Carousel.svelte';
import { stubAnimation } from '../../stubAnimation.js';
const makeItems = (n) => Array.from({ length: n }, (_, i) => ({ id: `p${i}` }));
const card = createRawSnippet((item) => ({
    render: () => `<span>${item().id}</span>`
}));
function show(props = {}, options = {}) {
    const animation = stubAnimation(options);
    const bound = $state({ current: props.current });
    const view = render((Carousel), {
        props: {
            items: makeItems(30),
            getKey: (item) => item.id,
            href: (item) => `/item/${item.id}`,
            card,
            empty: 'Nothing here',
            ...props,
            get current() {
                return bound.current;
            },
            set current(value) {
                bound.current = value;
            }
        }
    });
    flushSync();
    return { ...animation, ...view, bound };
}
const cards = () => [...document.querySelectorAll('[data-slot]')];
const focusable = () => cards().find((c) => c.tabIndex === 0);
afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});
describe('Carousel', () => {
    it('shows the empty text without items', () => {
        show({ items: [] });
        expect(screen.getByText('Nothing here')).toBeInTheDocument();
    });
    it('has a fixed number of cards for a long list, and no repeats in a short one', () => {
        const long = show({ items: makeItems(200) });
        expect(cards()).toHaveLength(24);
        long.unmount();
        show({ items: makeItems(9) });
        expect(new Set(cards().map((c) => c.getAttribute('href'))).size).toBe(9);
    });
    it.each(['flip', 'full'])('copes with one or two items in %s', (variant) => {
        for (const n of [1, 2]) {
            const view = show({ items: makeItems(n), variant });
            view.run(500);
            expect(cards()).toHaveLength(n);
            expect(cards()[0].style.transform).not.toMatch(/NaN|Infinity|e\+/);
            view.unmount();
        }
    });
    it('links the cards only when given an href', () => {
        show({ href: undefined });
        expect(screen.queryByRole('link')).toBeNull();
        expect(focusable().tagName).toBe('DIV');
    });
    it('hides the second side of a card from screen readers', () => {
        show({ items: makeItems(1) });
        expect(screen.getAllByText('p0')).toHaveLength(2);
        expect(screen.getByRole('link', { name: 'p0' })).toBeInTheDocument();
    });
    it('drifts, and stops completely when paused', async () => {
        const { run, bound, pending } = show();
        expect(bound.current).toBe('p0');
        run(4000);
        expect(bound.current).not.toBe('p0');
        await fireEvent.click(screen.getByRole('button', { name: 'Pause rotation' }));
        run(6000); // let the momentum run out
        const resting = bound.current;
        run(4000);
        expect(bound.current).toBe(resting);
        expect(pending()).toBe(0);
    });
    it('stands still at speed 0, without a pause button', () => {
        const { run, bound } = show({ speed: 0 });
        run(4000);
        expect(bound.current).toBe('p0');
        expect(screen.queryByRole('button')).toBeNull();
    });
    it('does not animate off screen', () => {
        const { run, bound, setVisible } = show();
        setVisible(false);
        run(4000);
        expect(bound.current).toBe('p0');
    });
    it('steps with the arrow keys, wrapping around the list', async () => {
        const { run, bound } = show();
        await fireEvent.keyDown(focusable(), { key: 'ArrowLeft' });
        run(800);
        expect(bound.current).toBe('p29');
    });
    it('holds still for a keyboard-focused card, and moves focus with the arrow keys', async () => {
        // jsdom has no notion of focus-visible from a script.
        const matches = Element.prototype.matches;
        vi.spyOn(Element.prototype, 'matches').mockImplementation(function (q) {
            return q === ':focus-visible' ? this === document.activeElement : matches.call(this, q);
        });
        const { run, bound } = show();
        focusable().focus();
        run(4000);
        expect(bound.current).toBe('p0');
        await fireEvent.keyDown(document.activeElement, { key: 'ArrowRight' });
        run(4000);
        expect(bound.current).toBe('p1');
        expect(document.activeElement).toBe(focusable());
        expect(document.activeElement).toHaveAttribute('href', '/item/p4');
    });
    it('never moves by itself under reduced motion, but obeys the arrow keys', async () => {
        const { run, bound } = show({}, { reducedMotion: true });
        run(4000);
        expect(bound.current).toBe('p0');
        expect(screen.queryByRole('button')).toBeNull();
        await fireEvent.keyDown(focusable(), { key: 'ArrowRight' });
        expect(bound.current).toBe('p1');
    });
    it('sizes cards for the screen, never larger on a phone', () => {
        const width = () => cards()[0].style.width;
        const desktop = show();
        expect(width()).toBe('260px');
        desktop.unmount();
        const phone = show({}, { phone: true });
        expect(width()).toBe('120px');
        phone.unmount();
        show({ cardSize: 100 }, { phone: true });
        expect(width()).toBe('100px');
    });
    it('fits more cards in when they are narrow, at the same height', () => {
        const size = () => [cards()[0].style.width, cards()[0].style.height, cards().length];
        const desktop = show({ variant: 'full', aspectRatio: '4 / 5' });
        expect(size()).toEqual(['208px', '260px', 17]);
        desktop.unmount();
        const phone = show({ variant: 'full', aspectRatio: 0.8 }, { phone: true });
        expect(size()).toEqual(['152px', '190px', 12]);
        phone.unmount();
        const limited = show({ variant: 'full', aspectRatio: 0.8, maxCards: 8 });
        expect(cards()).toHaveLength(8);
        limited.unmount();
        const short = show({ variant: 'full', aspectRatio: 0.8, items: makeItems(5) });
        expect(cards()).toHaveLength(5);
        short.unmount();
        show({ aspectRatio: 0.8 });
        expect(size()).toEqual(['208px', '260px', 24]);
    });
    it('stands cards on edge in flip, and faces them outward in full', () => {
        const flip = show();
        expect(cards()[0].style.transform).toContain('rotateY(90deg)');
        flip.unmount();
        show({ variant: 'full' });
        expect(cards()).toHaveLength(14);
        expect(cards()[0].style.transform).not.toContain('rotateY(90deg)');
        expect(focusable()).toHaveAttribute('href', '/item/p0');
    });
    describe('current', () => {
        it('is where the carousel starts', () => {
            const { bound } = show({ current: 'p7', variant: 'full' });
            expect(bound.current).toBe('p7');
            expect(focusable()).toHaveAttribute('href', '/item/p7');
        });
        it('turns the ring when the app sets it, the short way round', () => {
            const { run, bound } = show({ speed: 0 });
            const seen = new Set();
            bound.current = 'p27';
            for (let i = 0; i < 60; i++) {
                run(16);
                seen.add(bound.current);
            }
            expect(bound.current).toBe('p27');
            expect(seen).not.toContain('p15');
        });
        it('survives items that arrive later', async () => {
            const { rerender, bound } = show({ items: [], current: 'p5', variant: 'full' });
            expect(bound.current).toBe('p5');
            await rerender({ items: makeItems(30) });
            expect(bound.current).toBe('p5');
            expect(focusable()).toHaveAttribute('href', '/item/p5');
        });
        it('stays on the same item when the list changes', async () => {
            const { rerender, bound } = show({ current: 'p5', variant: 'full' });
            await rerender({ items: makeItems(30).slice(3) });
            expect(bound.current).toBe('p5');
            expect(focusable()).toHaveAttribute('href', '/item/p5');
        });
        it('falls back to what is in front when the item is gone', async () => {
            const { rerender, bound } = show({ current: 'p5' });
            await rerender({ items: makeItems(3) });
            expect(['p0', 'p1', 'p2']).toContain(bound.current);
        });
        it('is separate for two carousels', () => {
            const first = show({ current: 'p3', speed: 0 });
            const second = show({ speed: 0 });
            expect(first.bound.current).toBe('p3');
            expect(second.bound.current).toBe('p0');
        });
    });
});
