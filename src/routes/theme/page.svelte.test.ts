import { render, screen } from '@testing-library/svelte';
import { expect, it } from 'vitest';
import Page from './+page.svelte';

it('lists the colours and the other variables', () => {
	render(Page);
	expect(screen.getByRole('heading', { name: 'Theme' })).toBeInTheDocument();
	const [colours, shapes] = screen.getAllByRole('list');
	expect(colours.querySelectorAll('li')).toHaveLength(14);
	expect(shapes.querySelectorAll('li')).toHaveLength(24);
});
