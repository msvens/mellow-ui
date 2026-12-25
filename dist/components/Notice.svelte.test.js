import { render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it } from 'vitest';
import Notice from './Notice.svelte';
const children = createRawSnippet(() => ({
    render: () => '<span>Could not load the results</span>'
}));
describe('Notice', () => {
    it('is a box with the tone icon, and no role unless live', () => {
        render(Notice, { children, tone: 'error' });
        const text = screen.getByText('Could not load the results');
        const box = text.closest('.items-start');
        expect(box).toHaveClass('soft:bg-danger-line/5');
        expect(box.querySelector('svg')).not.toBeNull();
        expect(screen.queryByRole('alert')).toBeNull();
        expect(screen.queryByRole('status')).toBeNull();
    });
    it('can leave out the icon', () => {
        render(Notice, { children, icon: false });
        expect(screen.getByText('Could not load the results').closest('.items-start').querySelector('svg')).toBeNull();
    });
    it('is read out when live: as an alert for an error, else as a status', () => {
        const { unmount } = render(Notice, { children, tone: 'error', live: true });
        expect(screen.getByRole('alert')).toHaveTextContent('Could not load the results');
        unmount();
        render(Notice, { children, variant: 'line', live: true });
        expect(screen.getByRole('status')).toHaveTextContent('Could not load the results');
    });
    it('is a quiet line, muted unless given a tone, centred unless told otherwise', () => {
        const { unmount } = render(Notice, { children, variant: 'line' });
        expect(screen.getByText('Could not load the results').parentElement).toHaveClass('soft:text-fg-muted', 'text-center');
        unmount();
        render(Notice, { children, variant: 'line', tone: 'error', align: 'start', class: 'mt-2' });
        expect(screen.getByText('Could not load the results').parentElement).toHaveClass('soft:text-danger-text', 'text-left', 'mt-2');
    });
});
