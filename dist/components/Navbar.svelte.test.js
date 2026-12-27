import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { Clock, Trophy } from 'svelte-hero-icons';
import { describe, expect, it } from 'vitest';
import Navbar from './Navbar.svelte';
import { currentFor } from './navbar.js';
const text = (value) => createRawSnippet(() => ({ render: () => `<span>${value}</span>` }));
const props = {
    brand: text('my app'),
    currentPath: '/',
    items: [
        { href: '/today', label: 'Today', icon: Clock, pinned: true },
        { href: '/results', label: 'Results', icon: Trophy }
    ],
    endItems: [{ label: 'More', items: [{ href: '/guide', label: 'Guide' }] }]
};
/** The element a button opens. */
const panelOf = (button) => document.getElementById(button.getAttribute('aria-controls'));
// jsdom has no media queries, so both the bar's links and the phone menu's are present.
const menuButton = () => screen.getByRole('button', { name: 'Menu' });
const groupButton = () => screen.getByRole('button', { name: 'More' });
describe('currentFor', () => {
    it.each([
        ['/results', '/results', 'page'],
        ['/results/2026', '/results', 'true'],
        ['/resultsother', '/results', undefined],
        ['/', '/', 'page'],
        ['/results', '/', undefined]
    ])('on %s, a link to %s is %s', (path, href, expected) => {
        expect(currentFor(path, href)).toBe(expected);
    });
});
describe('Navbar', () => {
    it('links the brand, with a name of its own if given', () => {
        render(Navbar, { ...props, brandLabel: 'My app, home' });
        expect(screen.getByRole('link', { name: 'My app, home' })).toHaveAttribute('href', '/');
    });
    it('marks the current link in the bar and in the menu', () => {
        render(Navbar, { ...props, currentPath: '/results/2026' });
        const links = screen.getAllByText('Results').map((el) => el.closest('a'));
        expect(links).toHaveLength(2);
        for (const link of links)
            expect(link).toHaveAttribute('aria-current', 'true');
        expect(screen.getAllByText('Today')[0].closest('a')).not.toHaveAttribute('aria-current');
    });
    it('lists everything but pinned links in the menu, groups under their label', () => {
        render(Navbar, props);
        const menu = within(panelOf(menuButton()));
        expect(menu.getByText('Results')).toBeInTheDocument();
        expect(menu.queryByText('Today')).toBeNull();
        expect(menu.getByText('More')).toBeInTheDocument();
        expect(menu.getByText('Guide')).toBeInTheDocument();
    });
    it('has no menu when every link is pinned', () => {
        render(Navbar, { ...props, items: [props.items[0]], endItems: [] });
        expect(screen.queryByRole('button', { name: 'Menu' })).toBeNull();
    });
    it('puts leadingActions before the end items and actions after them', () => {
        render(Navbar, { ...props, leadingActions: text('theme'), actions: text('account') });
        const [theme, more, account] = [
            screen.getByText('theme'),
            groupButton(),
            screen.getByText('account')
        ];
        expect(theme.compareDocumentPosition(more) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(more.compareDocumentPosition(account) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });
    it('names the bar and takes classes for it', () => {
        render(Navbar, { ...props, 'aria-label': 'Main', class: 'bg-black' });
        expect(screen.getByRole('navigation', { name: 'Main' })).toHaveClass('bg-black', 'base:bg-surface');
    });
    it('renders the actions once', () => {
        render(Navbar, { ...props, actions: text('theme button'), leadingActions: text('language') });
        expect(screen.getAllByText('theme button')).toHaveLength(1);
        expect(screen.getAllByText('language')).toHaveLength(1);
    });
    it('names icon links, and has no button inside a link', () => {
        const { container } = render(Navbar, { ...props, display: 'icon' });
        expect(screen.getAllByRole('link', { name: 'Today' })[0]).toHaveAttribute('href', '/today');
        expect(container.querySelector('a button, button a')).toBeNull();
    });
    describe.each([
        ['phone menu', menuButton],
        ['dropdown', groupButton]
    ])('%s', (_, button) => {
        async function opened() {
            const view = render(Navbar, props);
            expect(panelOf(button()).inert).toBe(true);
            await fireEvent.click(button());
            expect(panelOf(button()).inert).toBe(false);
            expect(button()).toHaveAttribute('aria-expanded', 'true');
            return view;
        }
        const expectClosed = () => {
            expect(panelOf(button()).inert).toBe(true);
            expect(button()).toHaveAttribute('aria-expanded', 'false');
        };
        it('closes on its button', async () => {
            await opened();
            await fireEvent.click(button());
            expectClosed();
        });
        it('closes on Escape and returns focus to its button', async () => {
            await opened();
            within(panelOf(button())).getByText('Guide').closest('a').focus();
            await fireEvent.keyDown(document.activeElement, { key: 'Escape' });
            expectClosed();
            expect(button()).toHaveFocus();
        });
        it('closes on a click outside', async () => {
            await opened();
            await fireEvent.click(document.body);
            expectClosed();
        });
        it('closes when focus moves out', async () => {
            await opened();
            button().focus();
            await fireEvent.focusOut(button(), {
                relatedTarget: screen.getByRole('link', { name: 'my app' })
            });
            expectClosed();
        });
        it('closes when a link is followed', async () => {
            await opened();
            await fireEvent.click(within(panelOf(button())).getByText('Guide'));
            expectClosed();
        });
        it('closes when the path changes', async () => {
            const { rerender } = await opened();
            await rerender({ currentPath: '/results' });
            expectClosed();
        });
    });
    it('does not take focus on Escape while closed', async () => {
        render(Navbar, props);
        const brand = screen.getByRole('link', { name: 'my app' });
        brand.focus();
        await fireEvent.keyDown(brand, { key: 'Escape' });
        expect(brand).toHaveFocus();
    });
    describe('position', () => {
        const nav = () => screen.getAllByRole('navigation')[0];
        it('is sticky, with nothing after it, by default', () => {
            render(Navbar, props);
            expect(nav()).toHaveClass('sticky');
            expect(nav().nextElementSibling).toBeNull();
        });
        // The spacer keeps the bar's space free, so the page needs none of its own.
        it('is pinned to the window with fixed, and keeps its height free below it', () => {
            render(Navbar, { ...props, position: 'fixed' });
            expect(nav()).toHaveClass('fixed', 'inset-x-0');
            expect(nav().nextElementSibling).toHaveClass('h-[calc(4rem+1px)]');
            expect(nav().nextElementSibling).toHaveAttribute('aria-hidden', 'true');
        });
        it('keeps a dense bar’s height free', () => {
            render(Navbar, { ...props, position: 'fixed', dense: true });
            expect(nav().nextElementSibling).toHaveClass('h-[calc(3rem+1px)]');
        });
    });
    describe('translucent', () => {
        const nav = () => screen.getAllByRole('navigation')[0];
        const blur = () => nav().querySelector('[class*="backdrop-blur-(--ui-navbar-blur)"]');
        it('is solid by default', () => {
            render(Navbar, props);
            expect(nav()).toHaveClass('base:bg-surface');
            expect(blur()).toBeNull();
        });
        // The blur is on a layer of its own, not the bar, so the phone menu's backdrop still blurs.
        it('lets the page show through, blurred by a layer behind the content', () => {
            render(Navbar, { ...props, translucent: true });
            expect(nav().className).toContain('var(--ui-navbar-opacity)');
            expect(nav().className).not.toContain('backdrop-blur');
            expect(blur()).toHaveAttribute('aria-hidden', 'true');
        });
    });
    it('takes its shadow from the theme', () => {
        render(Navbar, props);
        expect(screen.getAllByRole('navigation')[0].className).toContain('var(--ui-navbar-shadow)');
    });
    describe('external links', () => {
        const external = {
            ...props,
            currentPath: 'https://github.com/someone',
            items: [
                { href: 'https://github.com/someone', label: 'GitHub', pinned: true, external: true },
                { href: 'https://example.com', label: 'Elsewhere', external: true }
            ],
            endItems: [
                {
                    label: 'More',
                    items: [{ href: 'https://docs.example.com', label: 'Docs', external: true }]
                }
            ]
        };
        // The bar, the pinned links, the dropdown and the phone menu: jsdom shows them all at once.
        it('open in a new tab wherever they are, and are never the current page', () => {
            render(Navbar, external);
            const links = ['GitHub', 'Elsewhere', 'Docs'].flatMap((name) => screen.getAllByRole('link', { name, hidden: true }));
            expect(links.length).toBeGreaterThanOrEqual(5);
            for (const link of links) {
                expect(link).toHaveAttribute('target', '_blank');
                expect(link).toHaveAttribute('rel', 'noopener noreferrer');
                expect(link).not.toHaveAttribute('aria-current');
            }
        });
        it('do not mark their dropdown as current', () => {
            render(Navbar, { ...external, currentPath: 'https://docs.example.com' });
            expect(groupButton()).not.toHaveClass('text-fg');
        });
    });
    describe('contentClass', () => {
        const nav = () => screen.getAllByRole('navigation')[0];
        it('goes on the row inside, and the bar drops its own padding at the sides', () => {
            render(Navbar, { ...props, contentClass: 'max-w-4xl px-6' });
            expect(nav()).not.toHaveClass('base:px-2');
            expect(nav().querySelector('.max-w-4xl')).toHaveClass('mx-auto', 'px-6');
            expect(screen.getByRole('link', { name: 'my app' })).toHaveClass('-ml-1');
        });
        it('leaves the bar its padding without it', () => {
            render(Navbar, props);
            expect(nav()).toHaveClass('base:px-2');
        });
    });
});
