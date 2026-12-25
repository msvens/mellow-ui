export interface TabItem<T> {
    /** What `value` becomes when it is chosen. */
    value: T;
    /** Its text. */
    label: string;
    /** A second, smaller line, e.g. a round's date. */
    sublabel?: string;
    /** Makes the tabs links, for tabs that are pages. Give it to all of them or none. */
    href?: string;
    /** It can't be chosen. */
    disabled?: boolean;
}
export interface TabsProps<T> {
    /** The tabs, in order. */
    items: readonly TabItem<T>[];
    /** The chosen tab. For links, the current page's. */
    value?: T;
    /** Called when the visitor chooses a tab, with its value. Not for links. */
    onchange?: (value: T) => void;
    /** Names the strip for screen readers, e.g. "Results". */
    label: string;
    /** Less padding and smaller text. */
    compact?: boolean;
    /** For the strip. */
    class?: string;
}
declare function $$render<T extends string | number>(): {
    props: TabsProps<T>;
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
declare const Tabs: $$IsomorphicComponent;
type Tabs<T extends string | number> = InstanceType<typeof Tabs<T>>;
export default Tabs;
