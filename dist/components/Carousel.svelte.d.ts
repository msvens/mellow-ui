import type { Snippet } from 'svelte';
/**
 * `flip`: cards stand on edge around the ring, like pages in a Rolodex, and turn over as they
 * pass the front. `full`: cards face outward, so the front one is seen whole.
 */
export type CarouselVariant = 'flip' | 'full';
export interface CarouselLabels {
    /** The carousel's accessible name. */
    name: string;
    /** The button that starts the rotation. */
    start: string;
    /** The button that pauses it. */
    pause: string;
}
export interface CarouselProps<T, K extends string | number> {
    /** One card each. */
    items: T[];
    /** A key that stays with the item. `current` is one of these. */
    getKey: (item: T) => K;
    /**
     * What is on a card, given the item and the card's width and height in pixels. It is drawn on both sides
     * of the card, so use `href` rather than links or buttons in here.
     */
    card: Snippet<[T, width: number, height: number]>;
    /** Makes the whole card a link. */
    href?: (item: T) => string;
    /** Shown instead of the carousel when there are no items. */
    empty: string | Snippet;
    variant?: CarouselVariant;
    /** Width by height of the cards, such as `4 / 5` or `0.8`. Square when left out. */
    aspectRatio?: number | string;
    /** Height of the cards in pixels. */
    cardSize?: number;
    /**
     * Height of the cards in pixels on phones.
     * @default 120 for `flip`, 190 for `full`, at most `cardSize`
     */
    phoneCardSize?: number;
    /**
     * The most cards in the ring at once. A longer list passes through them. When left out, `full`
     * fits more cards in if they are narrow, so that the ring stays as wide.
     */
    maxCards?: number;
    /** Cards passing the front per second when left alone. 0 stands still. */
    speed?: number;
    /** Key of the item in front. Bind it to remember the position, or set it to turn the ring. */
    current?: K;
    /** Accessible names, for another language. */
    labels?: CarouselLabels;
    /** For the carousel, e.g. its margin. */
    class?: string;
}
declare function $$render<T, K extends string | number>(): {
    props: CarouselProps<T, K>;
    exports: {};
    bindings: "current";
    slots: {};
    events: {};
};
declare class __sveltets_Render<T, K extends string | number> {
    props(): ReturnType<typeof $$render<T, K>>['props'];
    events(): ReturnType<typeof $$render<T, K>>['events'];
    slots(): ReturnType<typeof $$render<T, K>>['slots'];
    bindings(): "current";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <T, K extends string | number>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<T, K>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<T, K>['props']>, ReturnType<__sveltets_Render<T, K>['events']>, ReturnType<__sveltets_Render<T, K>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<T, K>['bindings']>;
    } & ReturnType<__sveltets_Render<T, K>['exports']>;
    <T, K extends string | number>(internal: unknown, props: ReturnType<__sveltets_Render<T, K>['props']> & {}): ReturnType<__sveltets_Render<T, K>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any, any>['bindings']>;
}
declare const Carousel: $$IsomorphicComponent;
type Carousel<T, K extends string | number> = InstanceType<typeof Carousel<T, K>>;
export default Carousel;
