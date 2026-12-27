import type { HTMLButtonAttributes } from 'svelte/elements';
import type { SelectLabels, SelectOption } from './select.js';
interface OwnProps<T> {
    /** The choices, in order. */
    options: readonly SelectOption<T>[];
    /** Above the field, and its accessible name. */
    label?: string;
    /** Shown when nothing is chosen. */
    placeholder?: string;
    /** Help below the field. An error takes its place. */
    hint?: string;
    /** Says what is wrong, and marks the field as invalid. */
    error?: string;
    /** A search field above the options, for long lists. */
    search?: boolean;
    /** Any left out keep their English default. */
    labels?: Partial<SelectLabels>;
    /** Name in a form. */
    name?: string;
    /** Less padding, for rows of controls. */
    compact?: boolean;
    /** The field can't be used. */
    disabled?: boolean;
    /** For the whole field, label included. It fills its container unless this says otherwise. */
    class?: string;
}
/**
 * Other attributes go to the button. Without a `label`, give an `aria-label`.
 *
 * `M` follows from `multiple`, as `H` does from `href` in `ButtonProps`.
 */
export type SelectProps<T, M extends boolean = boolean> = OwnProps<T> & Omit<HTMLButtonAttributes, keyof OwnProps<T> | 'value' | 'onchange' | 'children' | 'type'> & {
    /** Lets the visitor pick several. `value` is then an array. */
    multiple?: M;
} & (M extends true ? {
    multiple: true;
    value?: T[];
    onchange?: (value: T[]) => void;
} : {
    multiple?: false;
    /** `null` or `undefined`: nothing chosen. */
    value?: T | null;
    /** Called when the visitor chooses something, with the new value. */
    onchange?: (value: T) => void;
});
declare function $$render<T extends string | number, M extends boolean = false>(): {
    props: SelectProps<T, M>;
    exports: {};
    bindings: "value";
    slots: {};
    events: {};
};
declare class __sveltets_Render<T extends string | number, M extends boolean = false> {
    props(): ReturnType<typeof $$render<T, M>>['props'];
    events(): ReturnType<typeof $$render<T, M>>['events'];
    slots(): ReturnType<typeof $$render<T, M>>['slots'];
    bindings(): "value";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <T extends string | number, M extends boolean = false>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<T, M>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<T, M>['props']>, ReturnType<__sveltets_Render<T, M>['events']>, ReturnType<__sveltets_Render<T, M>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<T, M>['bindings']>;
    } & ReturnType<__sveltets_Render<T, M>['exports']>;
    <T extends string | number, M extends boolean = false>(internal: unknown, props: ReturnType<__sveltets_Render<T, M>['props']> & {}): ReturnType<__sveltets_Render<T, M>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any, any>['bindings']>;
}
declare const Select: $$IsomorphicComponent;
type Select<T extends string | number, M extends boolean = false> = InstanceType<typeof Select<T, M>>;
export default Select;
