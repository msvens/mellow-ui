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
        expect(screen.getByRole('navigation', { name: 'Main' })).toHaveClass('bg-black', 'soft:bg-surface');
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
});
