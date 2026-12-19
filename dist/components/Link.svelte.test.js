import { render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it } from 'vitest';
import Link from './Link.svelte';
const children = createRawSnippet(() => ({ render: () => '<span>Results</span>' }));
describe('Link', () => {
    it('renders a link in the link colour, underlined on hover', () => {
        render(Link, { href: '/results', children });
        const link = screen.getByRole('link', { name: 'Results' });
        expect(link).toHaveAttribute('href', '/results');
        expect(link).toHaveClass('soft:text-link', 'hover:soft:underline');
    });
    it('applies the colour, the underline and extra classes', () => {
        render(Link, { href: '/', children, color: 'muted', underline: 'always', class: 'ml-2' });
        expect(screen.getByRole('link')).toHaveClass('soft:text-fg-muted', 'soft:underline', 'ml-2');
    });
    it('passes other attributes to the element', () => {
        render(Link, { href: '/', children, 'aria-label': 'All results', rel: 'nofollow' });
        expect(screen.getByRole('link', { name: 'All results' })).toHaveAttribute('rel', 'nofollow');
    });
});
