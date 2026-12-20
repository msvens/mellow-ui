import type { Snippet } from 'svelte';
import type { Photo } from './photo.js';
export interface PhotoGridProps<T extends Photo> {
    photos: T[];
    /** Shown instead of the grid when there are no photos. */
    empty: string | Snippet;
    columns?: number;
    /** Columns on phones. The same number when left out. */
    phoneColumns?: number;
    /** Pixels between photos. */
    gap?: number;
    /** Width by height of the tiles, such as `3 / 2` or `1.5`. Photos are cropped to fit. */
    aspectRatio?: number | string;
    isDimmed?: (photo: T) => boolean;
    /** A bar along the bottom of each photo, outside its link. Put buttons in here. */
    overlay?: Snippet<[photo: T, index: number]>;
    class?: string;
}
declare function $$render<T extends Photo>(): {
    props: PhotoGridProps<T>;
    exports: {};
    bindings: "";
    slots: {};
    events: {};
};
declare class __sveltets_Render<T extends Photo> {
    props(): ReturnType<typeof $$render<T>>['props'];
    events(): ReturnType<typeof $$render<T>>['events'];
    slots(): ReturnType<typeof $$render<T>>['slots'];
    bindings(): "";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <T extends Photo>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<T>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<T>['props']>, ReturnType<__sveltets_Render<T>['events']>, ReturnType<__sveltets_Render<T>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<T>['bindings']>;
    } & ReturnType<__sveltets_Render<T>['exports']>;
    <T extends Photo>(internal: unknown, props: ReturnType<__sveltets_Render<T>['props']> & {}): ReturnType<__sveltets_Render<T>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const PhotoGrid: $$IsomorphicComponent;
type PhotoGrid<T extends Photo> = InstanceType<typeof PhotoGrid<T>>;
export default PhotoGrid;
