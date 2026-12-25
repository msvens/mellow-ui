import type { CarouselProps } from './Carousel.svelte';
import type { Photo } from './photo.js';
export interface PhotoCarouselProps extends Omit<CarouselProps<Photo, string>, 'items' | 'getKey' | 'href' | 'card'> {
    /** One card each, linking to its `href`. */
    photos: Photo[];
}
declare const PhotoCarousel: import("svelte").Component<PhotoCarouselProps, {}, "current">;
type PhotoCarousel = ReturnType<typeof PhotoCarousel>;
export default PhotoCarousel;
