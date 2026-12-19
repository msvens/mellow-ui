import { render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it } from 'vitest';
import PhotoGrid from './PhotoGrid.svelte';
import type { Photo } from './photo.js';

const photos: Photo[] = ['a', 'b', 'c'].map((id) => ({
	id,
	href: `/photo/${id}`,
	src: `/thumbs/${id}.jpg`,
	alt: `Title ${id}`
}));
const props = { photos, empty: 'No photos' };

describe('PhotoGrid', () => {
	it('links each photo, and leaves loading to the browser', () => {
		render(PhotoGrid<Photo>, props);
		expect(screen.getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual([
			'/photo/a',
			'/photo/b',
			'/photo/c'
		]);
		const image = screen.getByAltText('Title a');
		expect(image).toHaveAttribute('src', '/thumbs/a.jpg');
		expect(image).toHaveAttribute('loading', 'lazy');
	});

	it('shows the empty text without photos', () => {
		render(PhotoGrid<Photo>, { ...props, photos: [] });
		expect(screen.getByText('No photos')).toBeInTheDocument();
	});

	it('uses the same columns on phones unless told otherwise', async () => {
		const { container, rerender } = render(PhotoGrid<Photo>, { ...props, columns: 4, gap: 0 });
		const style = () => container.querySelector<HTMLElement>('.grid')!.style;
		expect(style().getPropertyValue('--columns')).toBe('4');
		expect(style().getPropertyValue('--phone-columns')).toBe('4');
		expect(style().gap).toBe('0px');
		await rerender({ phoneColumns: 2 });
		expect(style().getPropertyValue('--phone-columns')).toBe('2');
	});

	it('dims only the photos the app marks', () => {
		render(PhotoGrid<Photo>, { ...props, isDimmed: (p: Photo) => p.id === 'b' });
		expect(screen.getByAltText('Title b')).toHaveClass('opacity-25');
		expect(screen.getByAltText('Title a')).not.toHaveClass('opacity-25');
	});

	it('gives the overlay the photo and its index, outside the link', () => {
		const overlay = createRawSnippet((photo: () => Photo, index: () => number) => ({
			render: () => `<button>${photo().id} at ${index()}</button>`
		}));
		render(PhotoGrid<Photo>, { ...props, overlay });
		const button = screen.getByRole('button', { name: 'c at 2' });
		expect(button.closest('a')).toBeNull();
	});

	it('badges videos only', () => {
		render(PhotoGrid<Photo>, {
			...props,
			photos: [photos[0], { ...photos[1], duration: 83 }]
		});
		expect(screen.getAllByText(/\d:\d\d/)).toHaveLength(1);
		expect(screen.getByText('1:23')).toBeInTheDocument();
	});
});
