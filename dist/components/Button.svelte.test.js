import { fireEvent, render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import Button from './Button.svelte';
const children = createRawSnippet(() => ({ render: () => '<span>Save</span>' }));
describe('Button', () => {
    it('does not submit a form unless asked to', () => {
        const { unmount } = render(Button, { children });
        expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('type', 'button');
        unmount();
        render(Button, { children, type: 'submit' });
        expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
    });
    it('calls onclick, but not while disabled', async () => {
        const onclick = vi.fn();
        const { rerender } = render(Button, { children, onclick });
        await fireEvent.click(screen.getByRole('button'));
        expect(onclick).toHaveBeenCalledOnce();
        await rerender({ disabled: true });
        screen.getByRole('button').click();
        expect(onclick).toHaveBeenCalledOnce();
    });
    it('is a link when it has an href', () => {
        render(Button, { props: { children, href: '/account', target: '_blank' } });
        const link = screen.getByRole('link', { name: 'Save' });
        expect(link).toHaveAttribute('href', '/account');
        expect(link).toHaveAttribute('target', '_blank');
        expect(link).not.toHaveAttribute('type');
        expect(screen.queryByRole('button')).toBeNull();
    });
    it('applies the variant, the colour and extra classes', () => {
        render(Button, { children, variant: 'outlined', color: 'error', class: 'mt-4' });
        expect(screen.getByRole('button')).toHaveClass('border-(length:--ui-border-width)', 'soft:border-[var(--ui-button-border,var(--ui-danger-line))]', 'mt-4');
    });
});
