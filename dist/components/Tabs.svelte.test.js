import { fireEvent, render, screen } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import Tabs from './Tabs.svelte';
const items = [
    { value: 'games', label: 'Games' },
    { value: 'rating', label: 'Rating', disabled: true },
    { value: 'opponents', label: 'Opponents', sublabel: '12' }
];
const tab = (name) => screen.getByRole('tab', { name });
describe('Tabs', () => {
    it('marks the chosen tab, and only it can be reached with Tab', () => {
        render((Tabs), { items, value: 'opponents', label: 'History' });
        expect(screen.getByRole('tablist', { name: 'History' })).toBeInTheDocument();
        expect(tab(/Opponents/)).toHaveAttribute('aria-selected', 'true');
        expect(tab(/Opponents/)).toHaveAttribute('tabindex', '0');
        expect(tab('Games')).toHaveAttribute('tabindex', '-1');
        expect(tab(/Opponents/)).toHaveTextContent('12');
    });
    it('chooses on a click, and tells the app', async () => {
        const onchange = vi.fn();
        render((Tabs), { items, value: 'games', label: 'History', onchange });
        await fireEvent.click(tab(/Opponents/));
        expect(tab(/Opponents/)).toHaveAttribute('aria-selected', 'true');
        expect(onchange).toHaveBeenCalledWith('opponents');
        await fireEvent.click(tab('Rating'));
        expect(onchange).toHaveBeenCalledOnce();
    });
    it('moves with the arrow keys, Home and End, past disabled tabs and round', async () => {
        render((Tabs), { items, value: 'games', label: 'History' });
        tab('Games').focus();
        await fireEvent.keyDown(tab('Games'), { key: 'ArrowRight' });
        expect(tab(/Opponents/)).toHaveAttribute('aria-selected', 'true');
        expect(document.activeElement).toBe(tab(/Opponents/));
        await fireEvent.keyDown(document.activeElement, { key: 'ArrowRight' });
        expect(tab('Games')).toHaveAttribute('aria-selected', 'true');
        await fireEvent.keyDown(document.activeElement, { key: 'End' });
        expect(tab(/Opponents/)).toHaveAttribute('aria-selected', 'true');
        await fireEvent.keyDown(document.activeElement, { key: 'Home' });
        expect(tab('Games')).toHaveAttribute('aria-selected', 'true');
    });
    it('is links in a nav when the items have an href', () => {
        render((Tabs), {
            items: [
                { value: 'clubs', label: 'Clubs', href: '/clubs' },
                { value: 'districts', label: 'Districts', href: '/districts' }
            ],
            value: 'clubs',
            label: 'Organisations'
        });
        expect(screen.getByRole('navigation', { name: 'Organisations' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Clubs' })).toHaveAttribute('aria-current', 'page');
        expect(screen.getByRole('link', { name: 'Districts' })).not.toHaveAttribute('aria-current');
        expect(screen.queryByRole('tab')).toBeNull();
    });
});
