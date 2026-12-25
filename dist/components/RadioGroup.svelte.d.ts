import type { HTMLAttributes } from 'svelte/elements';
export interface RadioOption<T> {
    /** What `value` becomes when it is chosen. */
    value: T;
    /** Its text. */
    label: string;
    /** It can't be chosen. */
    disabled?: boolean;
}
/** Other attributes go to the group, where an `onchange` also works. */
export interface RadioGroupProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
    /** The choices, in order. */
    options: readonly RadioOption<T>[];
    /** The chosen option's value. Bind it. */
    value?: T;
    /** Above the options, and the group's accessible name. */
    label?: string;
    /** Name in a form. */
    name?: string;
    /** Options under each other, or side by side. */
    direction?: 'column' | 'row';
    /** None can be chosen. */
    disabled?: boolean;
    /** One must be chosen before a form is sent. */
    required?: boolean;
    /** For the group, label included. */
    class?: string;
}
declare function $$render<T extends string | number>(): {
    props: RadioGroupProps<T>;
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
declare const RadioGroup: $$IsomorphicComponent;
type RadioGroup<T extends string | number> = InstanceType<typeof RadioGroup<T>>;
export default RadioGroup;
