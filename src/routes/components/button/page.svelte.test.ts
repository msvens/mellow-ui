import { fireEvent, render, screen } from '@testing-library/svelte';
import { expect, it } from 'vitest';
import Page from './+page.svelte';

it('keeps the code snippet in step with the settings', async () => {
	render(Page);
	const snippet = '<Button variant="contained" color="primary">Save</Button>';
	expect(screen.getByText(snippet)).toBeInTheDocument();
	await fireEvent.click(screen.getByLabelText('disabled'));
	expect(screen.getByText(snippet.replace('>Save', ' disabled>Save'))).toBeInTheDocument();
});
