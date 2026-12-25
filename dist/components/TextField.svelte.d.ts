import type { Snippet } from 'svelte';
import type { HTMLInputAttributes, HTMLTextareaAttributes } from 'svelte/elements';
import type { EitherAttributes } from './attributes.js';
interface OwnProps {
    /** A number for `type="number"`. */
    value?: string | number | null;
    /** Above the field, and its accessible name. */
    label?: string;
    /** Help below the field. An error takes its place. */
    hint?: string;
    /** Says what is wrong, and marks the field as invalid. */
    error?: string;
    /** Less padding, for rows of controls. */
    compact?: boolean;
    /** A button beside the field, as tall as the field. */
    action?: Snippet;
    /** Whether a multi-line field can be made taller by dragging its corner. */
    resize?: 'vertical' | 'none';
    /** Accessible name of the clear button in a search field. */
    clearLabel?: string;
    /** For the whole field, label included. It fills its container unless this says otherwise. */
    class?: string;
}
/**
 * With `rows` it is a multi-line field. Other attributes go to the element.
 *
 * `R` follows from `rows`, as `H` does in `ButtonProps`.
 */
export type TextFieldProps<R extends number | undefined = number | undefined> = OwnProps & {
    /** Makes it a multi-line field, this many lines tall. */
    rows?: R;
} & ([R] extends [undefined] ? Omit<HTMLInputAttributes, keyof OwnProps> & {
    rows?: undefined;
} : number extends R ? EitherAttributes<HTMLInputAttributes, HTMLTextareaAttributes, keyof OwnProps | 'rows'> : Omit<HTMLTextareaAttributes, keyof OwnProps | 'rows'>);
declare function $$render<R extends number | undefined = undefined>(): {
    props: TextFieldProps<R>;
    exports: {};
    bindings: "value";
    slots: {};
    events: {};
};
declare class __sveltets_Render<R extends number | undefined = undefined> {
    props(): ReturnType<typeof $$render<R>>['props'];
    events(): ReturnType<typeof $$render<R>>['events'];
    slots(): ReturnType<typeof $$render<R>>['slots'];
    bindings(): "value";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <R extends number | undefined = undefined>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<R>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<R>['props']>, ReturnType<__sveltets_Render<R>['events']>, ReturnType<__sveltets_Render<R>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<R>['bindings']>;
    } & ReturnType<__sveltets_Render<R>['exports']>;
    <R extends number | undefined = undefined>(internal: unknown, props: ReturnType<__sveltets_Render<R>['props']> & {}): ReturnType<__sveltets_Render<R>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const TextField: $$IsomorphicComponent;
type TextField<R extends number | undefined = undefined> = InstanceType<typeof TextField<R>>;
export default TextField;
