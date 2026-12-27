import { render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it } from 'vitest';
import Card from './Card.svelte';
const children = createRawSnippet(() => ({ render: () => '<p>Inside</p>' }));
describe('Card', () => {
    it("is a box with the theme's corners and line", () => {
        render(Card, { children });
        const card = screen.getByText('Inside').parentElement;
        expect(card.tagName).toBe('DIV');
        expect(card).toHaveClass('soft:rounded-(--ui-radius-box)', 'soft:border-line', 'soft:p-4');
    });
    it("can be another element, and the app's class comes last", () => {
        render(Card, { children, as: 'section', class: 'p-8', 'aria-label': 'Totals' });
        const card = screen.getByRole('region', { name: 'Totals' });
        expect(card.className.endsWith('p-8')).toBe(true);
    });
});
