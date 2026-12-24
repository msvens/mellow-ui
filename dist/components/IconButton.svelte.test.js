import { fireEvent, render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { Sun } from 'svelte-hero-icons';
import { afterEach, describe, expect, it, vi } from 'vitest';
import IconButton from './IconButton.svelte';
const props = { icon: Sun, title: 'Light mode' };
afterEach(() => vi.useRealTimers());
describe('IconButton', () => {
    it('takes its accessible name from the title, or from aria-label', () => {
        const { unmount } = render(IconButton, props);
        expect(screen.getByRole('button', { name: 'Light mode' })).toBeInTheDocument();
        unmount();
        render(IconButton, { ...props, 'aria-label': 'Switch theme' });
        expect(screen.getByRole('button', { name: 'Switch theme' })).toBeInTheDocument();
    });
    it('renders content that is not an icon', () => {
        const children = createRawSnippet(() => ({ render: () => '<span>🇸🇪</span>' }));
        render(IconButton, { title: 'Svenska', children });
        expect(screen.getByRole('button', { name: 'Svenska' })).toHaveTextContent('🇸🇪');
    });
    it('calls onclick and hides the tooltip', async () => {
        const onclick = vi.fn();
        render(IconButton, { ...props, onclick, delay: 0 });
        const button = screen.getByRole('button');
        await fireEvent.mouseEnter(button);
        expect(screen.getByRole('tooltip')).toBeInTheDocument();
        await fireEvent.click(button);
        expect(onclick).toHaveBeenCalledOnce();
        expect(screen.queryByRole('tooltip')).toBeNull();
    });
    it('shows the tooltip after the delay, and hides it on leave', async () => {
        vi.useFakeTimers();
        render(IconButton, { ...props, delay: 500 });
        const button = screen.getByRole('button');
        await fireEvent.mouseEnter(button);
        expect(screen.queryByRole('tooltip')).toBeNull();
        await vi.advanceTimersByTimeAsync(500);
        expect(screen.getByRole('tooltip')).toHaveTextContent('Light mode');
        await fireEvent.mouseLeave(button);
        expect(screen.queryByRole('tooltip')).toBeNull();
    });
    it('never shows the tooltip if the pointer leaves first', async () => {
        vi.useFakeTimers();
        render(IconButton, { ...props, delay: 500 });
        const button = screen.getByRole('button');
        await fireEvent.mouseEnter(button);
        await vi.advanceTimersByTimeAsync(200);
        await fireEvent.mouseLeave(button);
        await vi.advanceTimersByTimeAsync(500);
        expect(screen.queryByRole('tooltip')).toBeNull();
    });
    it('shows the tooltip on keyboard focus too', async () => {
        render(IconButton, { ...props, delay: 0 });
        await fireEvent.focus(screen.getByRole('button'));
        expect(screen.getByRole('tooltip')).toBeInTheDocument();
    });
    it('drops an open tooltip when it becomes disabled', async () => {
        const { rerender } = render(IconButton, { ...props, delay: 0 });
        await fireEvent.mouseEnter(screen.getByRole('button'));
        await rerender({ disabled: true });
        expect(screen.getByRole('button')).toBeDisabled();
        expect(screen.queryByRole('tooltip')).toBeNull();
    });
    it('turns its icon and says it is busy while busy', () => {
        render(IconButton, { ...props, busy: true });
        const button = screen.getByRole('button');
        expect(button).toHaveAttribute('aria-busy', 'true');
        expect(button.querySelector('.motion-safe\\:animate-spin svg')).not.toBeNull();
    });
    it('uses the given background', () => {
        render(IconButton, { ...props, background: 'rgb(0, 0, 0)' });
        expect(screen.getByRole('button')).toHaveStyle({ backgroundColor: 'rgb(0, 0, 0)' });
    });
    it('is a link with a tooltip when it has an href', async () => {
        render(IconButton, { ...props, href: '/photos', 'aria-current': 'page', delay: 0 });
        const link = screen.getByRole('link', { name: 'Light mode' });
        expect(link).toHaveAttribute('href', '/photos');
        expect(link).toHaveAttribute('aria-current', 'page');
        expect(screen.queryByRole('button')).toBeNull();
        await fireEvent.mouseEnter(link);
        expect(screen.getByRole('tooltip')).toBeInTheDocument();
    });
});
