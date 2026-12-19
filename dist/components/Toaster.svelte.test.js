import { fireEvent, render, screen } from '@testing-library/svelte';
import { createRawSnippet, tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { toast } from '../stores/toast.svelte.js';
import Dialog from './Dialog.svelte';
import Toaster from './Toaster.svelte';
beforeEach(() => {
    vi.useFakeTimers();
});
afterEach(() => {
    toast.dismiss();
    vi.useRealTimers();
});
const wait = async (ms) => {
    vi.advanceTimersByTime(ms);
    await tick();
};
describe('Toaster', () => {
    it('shows messages until their time is up', async () => {
        render(Toaster);
        toast.success('Saved');
        toast.error('Failed', { duration: 0 });
        await tick();
        expect(screen.getByText('Saved')).toBeInTheDocument();
        expect(screen.getByRole('alert')).toHaveTextContent('Failed');
        await wait(6000);
        expect(screen.queryByText('Saved')).toBeNull();
        await wait(60_000);
        expect(screen.getByText('Failed')).toBeInTheDocument();
    });
    it('closes one from its button or by its id', async () => {
        render(Toaster, { closeLabel: 'Stäng' });
        toast.info('One');
        const two = toast.info('Two');
        await tick();
        await fireEvent.click(screen.getAllByRole('button', { name: 'Stäng' })[0]);
        expect(screen.queryByText('One')).toBeNull();
        toast.dismiss(two);
        await tick();
        expect(screen.queryByText('Two')).toBeNull();
    });
    it('waits while the mouse is on a message', async () => {
        render(Toaster);
        toast.info('Long text');
        await tick();
        const area = screen.getByText('Long text').closest('[aria-live]');
        await wait(5500);
        await fireEvent.pointerEnter(area);
        await wait(60_000);
        expect(screen.getByText('Long text')).toBeInTheDocument();
        await fireEvent.pointerLeave(area);
        await wait(900);
        expect(screen.getByText('Long text')).toBeInTheDocument();
        await wait(200);
        expect(screen.queryByText('Long text')).toBeNull();
    });
    it('moves into an open dialog and back', async () => {
        const children = createRawSnippet(() => ({ render: () => '<p>Content</p>' }));
        const { unmount } = render(Toaster);
        const dialog = render(Dialog, { open: true, title: 'Edit', children });
        toast.error('Failed');
        await tick();
        expect(screen.getByRole('dialog')).toContainElement(screen.getByText('Failed'));
        await dialog.rerender({ open: false });
        expect(screen.getByText('Failed')).toBeInTheDocument();
        unmount();
        expect(screen.queryByText('Failed')).toBeNull();
    });
});
