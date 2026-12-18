import { render, screen } from '@testing-library/svelte';
import { expect, it } from 'vitest';
import Page from './+page.svelte';

it('renders the example app home page', () => {
	render(Page);
	expect(screen.getByRole('heading', { name: 'mellow-ui' })).toBeInTheDocument();
});
