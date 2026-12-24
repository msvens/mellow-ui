import { fireEvent, render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import TextField from './TextField.svelte';
/** Props with a `value` that can be bound, and read back. */
function bindable(props, value) {
    let current = $state(value);
    return {
        ...props,
        get value() {
            return current;
        },
        set value(next) {
            current = next;
        }
    };
}
describe('TextField', () => {
    it('ties the label to the field, and passes attributes on', () => {
        render(TextField, { label: 'Email', type: 'email', name: 'email', required: true });
        const field = screen.getByLabelText('Email');
        expect(field).toHaveAttribute('type', 'email');
        expect(field).toHaveAttribute('name', 'email');
        expect(field).toBeRequired();
    });
    it('binds text, and numbers as numbers', async () => {
        const text = bindable({ label: 'Text' }, 'a');
        render(TextField, { props: text });
        await fireEvent.input(screen.getByLabelText('Text'), { target: { value: 'b' } });
        expect(text.value).toBe('b');
        const number = bindable({ label: 'Number', type: 'number' }, 1);
        render(TextField, { props: number });
        await fireEvent.input(screen.getByLabelText('Number'), { target: { value: '7' } });
        expect(number.value).toBe(7);
    });
    it('is a textarea when given rows', async () => {
        const props = bindable({ label: 'Notes', rows: 4 }, 'a');
        render(TextField, { props });
        const field = screen.getByLabelText('Notes');
        expect(field.tagName).toBe('TEXTAREA');
        await fireEvent.input(field, { target: { value: 'b' } });
        expect(props.value).toBe('b');
    });
    it('lets a textarea be made taller unless told not to', () => {
        const { unmount } = render(TextField, { label: 'Notes', rows: 4 });
        expect(screen.getByRole('textbox')).not.toHaveClass('resize-none');
        unmount();
        render(TextField, { label: 'Notes', rows: 4, resize: 'none' });
        expect(screen.getByRole('textbox')).toHaveClass('resize-none');
    });
    it('describes the field with the hint, or with the error instead', async () => {
        const { rerender } = render(TextField, { label: 'Email', hint: 'For sign-in' });
        const field = screen.getByLabelText('Email');
        expect(field).toHaveAccessibleDescription('For sign-in');
        expect(field).not.toHaveAttribute('aria-invalid');
        await rerender({ error: 'Not an address' });
        expect(field).toHaveAccessibleDescription('Not an address');
        expect(field).toBeInvalid();
        expect(screen.queryByText('For sign-in')).toBeNull();
    });
    it('renders the action beside the field', () => {
        const action = createRawSnippet(() => ({ render: () => '<button>Go</button>' }));
        render(TextField, { label: 'Id', action });
        expect(screen.getByRole('button', { name: 'Go' })).toBeInTheDocument();
    });
    describe('search', () => {
        it('clears with the button, and tells the app', async () => {
            const oninput = vi.fn();
            const props = bindable({ label: 'Find', type: 'search', oninput }, 'bo');
            render(TextField, { props });
            await fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
            expect(props.value).toBe('');
            expect(oninput).toHaveBeenCalledOnce();
            expect(screen.getByLabelText('Find')).toHaveFocus();
            expect(screen.queryByRole('button')).toBeNull();
        });
        it('clears on the first Escape, and lets the next one through', async () => {
            const outside = vi.fn();
            document.addEventListener('keydown', outside);
            const props = bindable({ label: 'Find', type: 'search' }, 'bo');
            render(TextField, { props });
            const field = screen.getByLabelText('Find');
            await fireEvent.keyDown(field, { key: 'Escape' });
            expect(props.value).toBe('');
            expect(outside).not.toHaveBeenCalled();
            await fireEvent.keyDown(field, { key: 'Escape' });
            expect(outside).toHaveBeenCalledOnce();
            document.removeEventListener('keydown', outside);
        });
        it('has no clear button in other fields', () => {
            render(TextField, { label: 'Name', value: 'Bo' });
            expect(screen.queryByRole('button')).toBeNull();
        });
    });
});
