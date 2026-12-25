import type { Snippet } from 'svelte';
import type { IconSource } from 'svelte-hero-icons';
export interface SegmentedOption<T> {
    /** What `value` becomes when it is chosen. */
    value: T;
    /** Also the accessible name when there is an icon. */
    label: string;
    /** Shown instead of the label, which screen readers still get. */
    icon?: IconSource;
    /** Shown on hover. */
    title?: string;
    /** It can't be chosen. */
    disabled?: boolean;
}
/** One outline around all the options, or a chip for each. */
export type SegmentedVariant = 'joined' | 'chips';
export interface SegmentedControlProps<T> {
    /** The choices, in order. */
    options: readonly SegmentedOption<T>[];
    /** The chosen option's value. Bind it, or use `onchange`. */
    value?: T;
    /** Called when the visitor chooses an option, with its value. */
    onchange?: (value: T) => void;
    /** Names the group for screen readers, e.g. "Font size". */
    label: string;
    /**
     * What an option shows, in place of its label or icon, e.g. an "A" in the size it stands for.
     * Screen readers still read the label.
     */
    option?: Snippet<[SegmentedOption<T>]>;
    variant?: SegmentedVariant;
    /** Name in a form. */
    name?: string;
    /** None can be chosen. */
    disabled?: boolean;
    /** For the group. */
    class?: string;
}
declare function $$render<T extends string | number>(): {
    props: SegmentedControlProps<T>;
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
declare const SegmentedControl: $$IsomorphicComponent;
type SegmentedControl<T extends string | number> = InstanceType<typeof SegmentedControl<T>>;
export default SegmentedControl;
