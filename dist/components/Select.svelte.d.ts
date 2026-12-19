import type { HTMLButtonAttributes } from 'svelte/elements';
import type { SelectLabels, SelectOption } from './select.js';
interface OwnProps<T> {
    options: readonly SelectOption<T>[];
    label?: string;
    /** Shown when nothing is chosen. */
    placeholder?: string;
    /** A search field above the options, for long lists. */
    search?: boolean;
    labels?: SelectLabels;
    /** Name in a form. */
    name?: string;
    /** Less padding, for rows of controls. */
    compact?: boolean;
    disabled?: boolean;
    /** For the whole field, label included. It fills its container unless this says otherwise. */
    class?: string;
}
/** Other attributes go to the button. Without a `label`, give an `aria-label`. */
export type SelectProps<T> = OwnProps<T> & Omit<HTMLButtonAttributes, keyof OwnProps<T> | 'value' | 'onchange' | 'children' | 'type'> & ({
    multiple?: false;
    value?: T;
    /** Called when the visitor chooses something, with the new value. */
    onchange?: (value: T) => void;
} | {
    /** Lets the visitor pick several. `value` is then an array. */
    multiple: true;
    value?: T[];
    onchange?: (value: T[]) => void;
});
declare function $$render<T extends string | number>(): {
    props: SelectProps<T>;
    exports: {};
    bindings: "value";
    slots: {};
    events: {};
};
declare class __sveltets_Render<T extends string | number> {
    props(): ReturnType<typeof $$render<T>>['props'];
    events(): ReturnType<typeof $$render<T>>['events'];
    slots(): ReturnType<typeof $$render<T>>['slots'];
    bindings(): "value";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <T extends string | number>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<T>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<T>['props']>, ReturnType<__sveltets_Render<T>['events']>, ReturnType<__sveltets_Render<T>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<T>['bindings']>;
    } & ReturnType<__sveltets_Render<T>['exports']>;
    <T extends string | number>(internal: unknown, props: ReturnType<__sveltets_Render<T>['props']> & {}): ReturnType<__sveltets_Render<T>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const Select: $$IsomorphicComponent;
type Select<T extends string | number> = InstanceType<typeof Select<T>>;
export default Select;
