import { render, screen } from '@testing-library/svelte';
import { expect, it } from 'vitest';
import Page from './+page.svelte';

it('lists the theme colours', () => {
	render(Page);
	expect(screen.getByRole('heading', { name: 'Theme' })).toBeInTheDocument();
	expect(screen.getAllByRole('listitem')).toHaveLength(14);
});
