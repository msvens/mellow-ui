import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
import type { EitherAttributes } from './attributes.js';
export type ButtonVariant = 'text' | 'outlined' | 'contained';
export type ButtonColor = 'default' | 'primary' | 'warning' | 'error';
interface OwnProps {
    /** The label. */
    children: Snippet;
    /**
     * `contained` is filled, `outlined` has a border, `text` has neither, for the least
     * important actions.
     */
    variant?: ButtonVariant;
    /**
     * `primary` for the main action of a page or dialog; `warning` and `error` for one with
     * consequences, such as deleting.
     */
    color?: ButtonColor;
    /** As wide as its container. */
    fullWidth?: boolean;
    /** Smaller padding and text, for rows of controls. */
    compact?: boolean;
    /** For the button, e.g. its margin. */
    class?: string;
}
/**
 * With `href` it is a link that looks like a button. Other attributes go to the element.
 *
 * `H` follows from `href`. A plain union of the two would be simpler, but then TypeScript can't
 * tell which one it is when `href` is left out, and event handlers get no types.
 */
export type ButtonProps<H extends string | undefined = string | undefined> = OwnProps & {
    /** Makes it a link, to here. */
    href?: H;
} & ([H] extends [undefined] ? Omit<HTMLButtonAttributes, keyof OwnProps> & {
    href?: undefined;
} : string extends H ? EitherAttributes<HTMLButtonAttributes, HTMLAnchorAttributes, keyof OwnProps | 'href'> : Omit<HTMLAnchorAttributes, keyof OwnProps | 'href'>);
declare function $$render<H extends string | undefined = undefined>(): {
    props: ButtonProps<H>;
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
declare const Button: $$IsomorphicComponent;
type Button<H extends string | undefined = undefined> = InstanceType<typeof Button<H>>;
export default Button;
