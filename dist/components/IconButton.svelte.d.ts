import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
import type { EitherAttributes } from './attributes.js';
import type { IconSource } from 'svelte-hero-icons';
import type { TooltipPlacement } from './Tooltip.svelte';
export type IconButtonSize = 'small' | 'medium' | 'large';
interface OwnProps {
    /** A Heroicon from `svelte-hero-icons`. Or give `children`. */
    icon?: IconSource;
    /** Content that is not an icon, such as an emoji flag. */
    children?: Snippet;
    /** Tooltip text, and the accessible name unless `aria-label` is given. */
    title: string;
    /** Called on a click, with its event. */
    onclick?: (event: MouseEvent) => void;
    /** For buttons only; a link can't be disabled. */
    disabled?: boolean;
    /** Where the tooltip goes. */
    tooltipPlacement?: TooltipPlacement;
    /** Milliseconds of hover or focus before the tooltip shows. */
    delay?: number;
    /** 32, 40 or 48 pixels square. */
    size?: IconButtonSize;
    /** Turns the icon while something runs, e.g. a refresh, and tells screen readers it is busy. */
    busy?: boolean;
    /** Any CSS colour, for a button on top of an image. The icon then inherits its colour. */
    background?: string;
    /** For the button, e.g. its margin. */
    class?: string;
}
type Taken = keyof OwnProps | 'style' | 'onmouseenter' | 'onmouseleave' | 'onfocus' | 'onblur';
/**
 * With `href` it is a link that looks like a button. Other attributes go to the element.
 *
 * `H` follows from `href`, as in `ButtonProps`.
 */
export type IconButtonProps<H extends string | undefined = string | undefined> = OwnProps & {
    /** Makes it a link, to here. */
    href?: H;
} & ([H] extends [undefined] ? Omit<HTMLButtonAttributes, Taken> & {
    href?: undefined;
} : string extends H ? EitherAttributes<HTMLButtonAttributes, HTMLAnchorAttributes, Taken | 'href'> : Omit<HTMLAnchorAttributes, Taken | 'href'>);
declare function $$render<H extends string | undefined = undefined>(): {
    props: IconButtonProps<H>;
    exports: {};
    bindings: "";
    slots: {};
    events: {};
};
declare class __sveltets_Render<H extends string | undefined = undefined> {
    props(): ReturnType<typeof $$render<H>>['props'];
    events(): ReturnType<typeof $$render<H>>['events'];
    slots(): ReturnType<typeof $$render<H>>['slots'];
    bindings(): "";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <H extends string | undefined = undefined>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<H>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<H>['props']>, ReturnType<__sveltets_Render<H>['events']>, ReturnType<__sveltets_Render<H>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<H>['bindings']>;
    } & ReturnType<__sveltets_Render<H>['exports']>;
    <H extends string | undefined = undefined>(internal: unknown, props: ReturnType<__sveltets_Render<H>['props']> & {}): ReturnType<__sveltets_Render<H>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const IconButton: $$IsomorphicComponent;
type IconButton<H extends string | undefined = undefined> = InstanceType<typeof IconButton<H>>;
export default IconButton;
