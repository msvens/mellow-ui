import { render, screen } from '@testing-library/svelte';
import { expect, it } from 'vitest';
import Footer from './Footer.svelte';
it('lists its links in a named group', () => {
    render(Footer, {
        links: [
            { href: '/about', label: 'About' },
            { href: '/contact', label: 'Contact' }
        ]
    });
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Footer' })).toBeInTheDocument();
    expect(screen.getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual([
        '/about',
        '/contact'
    ]);
});
