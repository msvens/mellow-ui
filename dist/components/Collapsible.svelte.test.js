import { fireEvent, render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import Collapsible from './Collapsible.svelte';
const text = (value) => createRawSnippet(() => ({ render: () => `<span>${value}</span>` }));
const props = { summary: text('Norra – Wasa'), children: text('Board 1') };
describe('Collapsible', () => {
    it('opens and closes on its button, and says so', async () => {
        const ontoggle = vi.fn();
        render(Collapsible, { ...props, ontoggle });
        const button = screen.getByRole('button', { name: 'Norra – Wasa' });
        expect(button).toHaveAttribute('aria-expanded', 'false');
        expect(screen.queryByText('Board 1')).toBeNull();
        await fireEvent.click(button);
        expect(button).toHaveAttribute('aria-expanded', 'true');
        expect(screen.getByText('Board 1')).toBeVisible();
        expect(document.getElementById(button.getAttribute('aria-controls'))).toContainElement(screen.getByText('Board 1'));
        expect(ontoggle).toHaveBeenLastCalledWith(true);
        await fireEvent.click(button);
        expect(screen.queryByText('Board 1')).toBeNull();
        expect(ontoggle).toHaveBeenLastCalledWith(false);
    });
    it('can start open', () => {
        render(Collapsible, { ...props, open: true });
        expect(screen.getByText('Board 1')).toBeInTheDocument();
    });
});
