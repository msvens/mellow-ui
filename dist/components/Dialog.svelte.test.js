import { fireEvent, render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import Dialog from './Dialog.svelte';
const children = createRawSnippet(() => ({ render: () => '<p>Really?</p>' }));
const actions = createRawSnippet(() => ({ render: () => '<button>Delete</button>' }));
const props = { open: true, title: 'Delete album', children };
const dialog = () => screen.queryByRole('dialog');
describe('Dialog', () => {
    it('is there only while open, named by its title', async () => {
        const { rerender } = render(Dialog, { ...props, open: false });
        expect(dialog()).toBeNull();
        await rerender({ open: true });
        expect(dialog()).toHaveAccessibleName('Delete album');
        expect(screen.getByText('Really?')).toBeInTheDocument();
    });
    it('has a close button only when the app gives no buttons', async () => {
        const { rerender } = render(Dialog, { ...props, actions });
        expect(screen.queryByRole('button', { name: 'Close' })).toBeNull();
        expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument();
        await rerender({ actions: undefined });
        await fireEvent.click(screen.getByRole('button', { name: 'Close' }));
        expect(dialog()).toBeNull();
    });
    it('leaves closing to the app when it listens', async () => {
        const onclose = vi.fn();
        render(Dialog, { ...props, onclose });
        await fireEvent(dialog(), new Event('cancel', { cancelable: true }));
        expect(onclose).toHaveBeenCalledOnce();
        expect(dialog()).toBeInTheDocument();
    });
    it('closes on a click beside it, but not when the press began inside', async () => {
        render(Dialog, props);
        const box = dialog();
        await fireEvent.pointerDown(screen.getByText('Really?'));
        await fireEvent.click(box);
        expect(dialog()).toBe(box);
        await fireEvent.pointerDown(box);
        await fireEvent.click(box);
        expect(dialog()).toBeNull();
    });
    it('gives focus back to where it was', async () => {
        const opener = document.body.appendChild(document.createElement('button'));
        opener.focus();
        const { rerender } = render(Dialog, { ...props, actions });
        screen.getByRole('button', { name: 'Delete' }).focus();
        await rerender({ open: false });
        expect(opener).toHaveFocus();
        opener.remove();
    });
    it('is a form when it has onsubmit', async () => {
        const onsubmit = vi.fn();
        render(Dialog, { ...props, onsubmit });
        const form = dialog().querySelector('form');
        expect(await fireEvent.submit(form)).toBe(false);
        expect(onsubmit).toHaveBeenCalledOnce();
    });
});
