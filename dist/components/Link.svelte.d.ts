import type { Snippet } from 'svelte';
import type { ClassValue, HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
import type { EitherAttributes } from './attributes.js';
/** `inherit` takes the colour of the text around it, e.g. a name in a table cell. */
export type LinkColor = 'link' | 'fg' | 'muted' | 'inherit';
export type LinkUnderline = 'always' | 'hover' | 'never';
interface OwnProps {
    children: Snippet;
    color?: LinkColor;
    underline?: LinkUnderline;
    class?: ClassValue;
}
type Taken = keyof OwnProps;
/**
 * Without `href` it is a button that looks like a link, for an action in running text that isn't
 * navigation, such as showing more. `H` follows from `href`, as in `ButtonProps`.
 */
export type LinkProps<H extends string | undefined = string | undefined> = OwnProps & {
    href?: H;
} & ([H] extends [undefined] ? Omit<HTMLButtonAttributes, Taken> & {
    href?: undefined;
} : string extends H ? EitherAttributes<HTMLButtonAttributes, HTMLAnchorAttributes, Taken | 'href'> : Omit<HTMLAnchorAttributes, Taken | 'href'>);
declare function $$render<H extends string | undefined = undefined>(): {
    props: LinkProps<H>;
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
declare const Link: $$IsomorphicComponent;
type Link<H extends string | undefined = undefined> = InstanceType<typeof Link<H>>;
export default Link;
