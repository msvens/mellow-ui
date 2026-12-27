import { fireEvent, render, screen } from '@testing-library/svelte';
import { createRawSnippet, tick } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import ConfirmDialog, {} from './ConfirmDialog.svelte';
const children = createRawSnippet(() => ({
    render: () => '<span>The photos stay.<input type="hidden" name="id" value="7" /></span>'
}));
const props = { open: true, title: 'Delete the album?', confirmLabel: 'Delete', children };
const dialog = () => screen.queryByRole('dialog');
const button = (name) => screen.getByRole('button', { name });
describe('ConfirmDialog', () => {
    it('asks, and closes on cancel without confirming', async () => {
        const onconfirm = vi.fn();
        const oncancel = vi.fn();
        render(ConfirmDialog, { ...props, onconfirm, oncancel });
        expect(dialog()).toHaveAccessibleName('Delete the album?');
        expect(screen.getByText('The photos stay.')).toBeInTheDocument();
        await fireEvent.click(button('Cancel'));
        expect(dialog()).toBeNull();
        expect(onconfirm).not.toHaveBeenCalled();
        expect(oncancel).toHaveBeenCalledOnce();
    });
    it('waits for onconfirm, busy, then closes', async () => {
        let finish;
        const onconfirm = vi.fn(() => new Promise((resolve) => (finish = resolve)));
        render(ConfirmDialog, { ...props, onconfirm, busyLabel: 'Deleting…', color: 'error' });
        await fireEvent.click(button('Delete'));
        expect(onconfirm).toHaveBeenCalledOnce();
        expect(button('Deleting…')).toBeDisabled();
        expect(button('Cancel')).toBeDisabled();
        // Escape does nothing while it works.
        await fireEvent(dialog(), new Event('cancel', { cancelable: true }));
        expect(dialog()).toBeInTheDocument();
        finish();
        await vi.waitFor(() => expect(dialog()).toBeNull());
    });
    it('stays open when onconfirm fails', async () => {
        const logged = vi.spyOn(console, 'error').mockImplementation(() => { });
        const failure = new Error('offline');
        render(ConfirmDialog, { ...props, onconfirm: () => Promise.reject(failure) });
        await fireEvent.click(button('Delete'));
        await vi.waitFor(() => expect(button('Delete')).toBeEnabled());
        expect(dialog()).toBeInTheDocument();
        expect(logged).toHaveBeenCalledWith(failure);
        logged.mockRestore();
    });
    it('posts a real form to an action, with the inputs inside', () => {
        render(ConfirmDialog, { ...props, action: '?/delete' });
        const confirm = button('Delete');
        expect(confirm).toHaveAttribute('type', 'submit');
        const form = document.getElementById(confirm.getAttribute('form'));
        expect(form).toHaveAttribute('method', 'POST');
        expect(form).toHaveAttribute('action', '?/delete');
        expect(new FormData(form).get('id')).toBe('7');
    });
    it('closes after an enhanced action succeeds, and stays after it fails', async () => {
        let submit;
        const enhance = (_form, given) => void (submit = given);
        const update = vi.fn(async () => { });
        render(ConfirmDialog, { ...props, action: '?/delete', enhance });
        let after = submit();
        await tick();
        expect(button('Delete')).toBeDisabled();
        await after({ result: { type: 'failure' }, update });
        await tick();
        expect(dialog()).toBeInTheDocument();
        expect(button('Delete')).toBeEnabled();
        after = submit();
        await after({ result: { type: 'success' }, update });
        await tick();
        expect(update).toHaveBeenCalledTimes(2);
        expect(dialog()).toBeNull();
    });
});
