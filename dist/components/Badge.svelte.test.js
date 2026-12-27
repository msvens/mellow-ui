import { fireEvent, render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it } from 'vitest';
import Badge from './Badge.svelte';
const text = (value) => createRawSnippet(() => ({ render: () => `<span>${value}</span>` }));
describe('Badge', () => {
    it('shows its text in the tone and variant asked for', () => {
        render(Badge, { children: text('Live'), tone: 'success', variant: 'solid' });
        const badge = screen.getByText('Live').parentElement;
        expect(badge.tagName).toBe('SPAN');
        expect(badge).toHaveClass('base:bg-success', 'base:text-on-success');
    });
    it("is muted and tinted by default, and the app's class comes last", () => {
        render(Badge, { children: text('Draft'), class: 'bg-purple-100' });
        const badge = screen.getByText('Draft').parentElement;
        expect(badge).toHaveClass('base:bg-surface-hover', 'bg-purple-100');
        expect(badge.className.endsWith('bg-purple-100')).toBe(true);
    });
    // An app's plain class must beat the badge's own: these are in `base:`, which always loses.
    it('leaves its text size and weight to the app', () => {
        render(Badge, { children: text('Svelte') });
        const badge = screen.getByText('Svelte').parentElement;
        expect(badge).toHaveClass('base:text-xs', 'base:font-medium');
        expect(badge).not.toHaveClass('text-xs');
    });
    it('is read out by its label in place of its text', () => {
        render(Badge, { children: text('2'), label: '2 need attention' });
        expect(screen.getByText('2').closest('[aria-hidden]')).toHaveAttribute('aria-hidden', 'true');
        expect(screen.getByText('2 need attention')).toHaveClass('sr-only');
    });
    it('can be focused to show its tooltip, which also describes it', async () => {
        render(Badge, { children: text('Unrated'), tooltip: 'Games here are not rated.' });
        const badge = screen.getByRole('button', { name: 'Unrated' });
        expect(badge).toHaveAccessibleDescription('Games here are not rated.');
        expect(screen.queryByRole('tooltip')).toBeNull();
        await fireEvent.focus(badge);
        expect(screen.getByRole('tooltip')).toHaveTextContent('Games here are not rated.');
        await fireEvent.keyDown(badge, { key: 'Escape' });
        expect(screen.queryByRole('tooltip')).toBeNull();
    });
});
