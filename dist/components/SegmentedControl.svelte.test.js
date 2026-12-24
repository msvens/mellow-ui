import { fireEvent, render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { ArrowDown } from 'svelte-hero-icons';
import { describe, expect, it, vi } from 'vitest';
import SegmentedControl from './SegmentedControl.svelte';
const options = [
    { value: 's', label: 'Small', title: 'Small text' },
    { value: 'm', label: 'Medium' },
    { value: 'l', label: 'Large', disabled: true }
];
describe('SegmentedControl', () => {
    it('is a named group of radio buttons, with the chosen one checked', () => {
        render((SegmentedControl), { options, value: 'm', label: 'Font size' });
        expect(screen.getByRole('radiogroup', { name: 'Font size' })).toBeInTheDocument();
        expect(screen.getByRole('radio', { name: 'Medium' })).toBeChecked();
        expect(screen.getByRole('radio', { name: 'Large' })).toBeDisabled();
        expect(screen.getByRole('radio', { name: 'Small' }).closest('label')).toHaveAttribute('title', 'Small text');
    });
    it('chooses on a click, and tells the app', async () => {
        const onchange = vi.fn();
        render((SegmentedControl), { options, value: 'm', label: 'Font size', onchange });
        await fireEvent.click(screen.getByRole('radio', { name: 'Small' }));
        expect(screen.getByRole('radio', { name: 'Small' })).toBeChecked();
        expect(onchange).toHaveBeenCalledWith('s');
    });
    it('keeps the label for screen readers when an option shows an icon', () => {
        render((SegmentedControl), {
            options: [{ value: 'down', label: 'Lowest first', icon: ArrowDown }],
            label: 'Order'
        });
        expect(screen.getByRole('radio', { name: 'Lowest first' })).toBeInTheDocument();
    });
    it('looks like chips if asked', () => {
        render((SegmentedControl), { options, label: 'Font size', variant: 'chips' });
        expect(screen.getByRole('radiogroup')).toHaveClass('flex-wrap');
    });
    it('shows the option snippet, and keeps the label for screen readers', () => {
        const option = createRawSnippet((o) => ({
            render: () => `<span data-size="${o().value}">A</span>`
        }));
        render((SegmentedControl), { options, label: 'Font size', option });
        expect(screen.getByRole('radio', { name: 'Small' })).toBeInTheDocument();
        const shown = document.querySelector('[data-size="s"]');
        expect(shown).toHaveTextContent('A');
        expect(shown.closest('[aria-hidden="true"]')).not.toBeNull();
    });
});
