import { render, screen } from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import PhotoCarousel from './PhotoCarousel.svelte';
import { stubAnimation } from '../../stubAnimation.js';
const photo = {
    id: 'a',
    href: '/photo/a',
    src: '/thumb.jpg',
    srcLarge: '/large.jpg',
    alt: 'Sunset'
};
const src = () => screen.getByRole('img').getAttribute('src');
afterEach(() => vi.unstubAllGlobals());
describe('PhotoCarousel', () => {
    it('links each photo', () => {
        stubAnimation();
        render(PhotoCarousel, { photos: [photo], empty: 'No photos' });
        expect(screen.getByRole('region', { name: 'Photos' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Sunset' })).toHaveAttribute('href', '/photo/a');
    });
    it('loads the large image only for a large card that is seen whole', async () => {
        stubAnimation();
        const { rerender } = render(PhotoCarousel, { photos: [photo], empty: 'No photos' });
        expect(src()).toBe('/thumb.jpg');
        await rerender({ variant: 'full' });
        expect(src()).toBe('/large.jpg');
        await rerender({ cardSize: 150 });
        expect(src()).toBe('/thumb.jpg');
        await rerender({ cardSize: 260, photos: [{ ...photo, srcLarge: undefined }] });
        expect(src()).toBe('/thumb.jpg');
    });
    it('badges a video on both sides of its card', () => {
        stubAnimation();
        render(PhotoCarousel, { photos: [{ ...photo, duration: 65 }], empty: 'No photos' });
        expect(screen.getAllByText('1:05')).toHaveLength(2);
    });
});
