import { fireEvent, render, screen } from '@testing-library/svelte';
import { createRawSnippet, tick } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import Popover, {} from './Popover.svelte';
const children = createRawSnippet(() => ({ render: () => '<p>Blue: open tournaments</p>' }));
const trigger = createRawSnippet((props) => ({
    render: () => '<button type="button">Legend</button>',
    setup: (node) => {
        const button = node;
        const update = () => {
            const p = props();
            button.setAttribute('aria-expanded', String(p['aria-expanded']));
            button.onclick = p.onclick;
        };
        update();
        // Kept in step as the props change.
        const id = setInterval(update, 5);
        return () => clearInterval(id);
    }
}));
const panel = () => screen.queryByRole('dialog', { name: 'Legend' });
const settle = () => new Promise((resolve) => setTimeout(resolve, 20));
describe('Popover', () => {
    it('opens from its trigger, takes focus, and closes on Escape with focus back', async () => {
        render(Popover, { label: 'Legend', children, trigger });
        const button = screen.getByRole('button', { name: 'Legend' });
        expect(panel()).toBeNull();
        await fireEvent.click(button);
        await settle();
        expect(panel()).toHaveTextContent('Blue: open tournaments');
        expect(button).toHaveAttribute('aria-expanded', 'true');
        expect(document.activeElement).toBe(panel());
        await fireEvent.keyDown(panel(), { key: 'Escape' });
        expect(panel()).toBeNull();
        expect(document.activeElement).toBe(button);
    });
    it('closes on a click outside, and tells the app', async () => {
        const onclose = vi.fn();
        render(Popover, { label: 'Legend', children, trigger, open: true, onclose });
        await tick();
        await fireEvent.click(panel());
        expect(panel()).not.toBeNull();
        await fireEvent.click(document.body);
        expect(panel()).toBeNull();
        expect(onclose).toHaveBeenCalledOnce();
    });
    it('shows at an anchor elsewhere, which clicks in do not close it', async () => {
        const cell = document.createElement('div');
        cell.innerHTML = '<button type="button">3 more</button>';
        document.body.append(cell);
        // `props`, as testing-library takes a bare `anchor` for its own.
        render(Popover, { props: { label: 'Legend', children, anchor: cell, open: true } });
        await tick();
        await fireEvent.click(cell.querySelector('button'));
        expect(panel()).not.toBeNull();
        await fireEvent.click(document.body);
        expect(panel()).toBeNull();
        cell.remove();
    });
});
