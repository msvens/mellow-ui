export interface SearchPickerLabels {
    /** The button, and the field's name when there is no `label`. */
    search: string;
    /** Shown when a search finds nothing. */
    noResults: string;
    /** Shown when a search fails. */
    error: string;
}
export interface SearchPickerProps<T> {
    /**
     * Finds the results for a text. A rejected promise shows `labels.error`. `signal` is aborted
     * when a newer search replaces this one: hand it to `fetch` to cancel the request.
     */
    search: (text: string, options: {
        signal: AbortSignal;
    }) => Promise<readonly T[]> | readonly T[];
    /**
     * `submit`: on Enter or the button, for slow searches. `input`: as the visitor types, once
     * they pause, with no button.
     */
    searchOn?: 'submit' | 'input';
    /** With `searchOn="input"`: milliseconds after the last key before it searches. */
    delay?: number;
    /** With `searchOn="input"`: the fewest characters it searches for. */
    minLength?: number;
    /** A key that stays with a result, e.g. its id. */
    getKey: (item: T) => string | number;
    /** A result's name. Choosing one also puts this in the field. */
    optionLabel: (item: T) => string;
    /** A second, quieter text after the name, e.g. a club. */
    optionDetail?: (item: T) => string | undefined;
    /** Called with the result the visitor chooses. */
    onselect: (item: T) => void;
    /** Above the field, and its accessible name. */
    label?: string;
    /** In the empty field. */
    placeholder?: string;
    /** Help below the field, until a search says something there. */
    hint?: string;
    /** Any left out keep their English default. */
    labels?: Partial<SearchPickerLabels>;
    /** Less padding, for rows of controls. */
    compact?: boolean;
    /** For the whole field, label included. It fills its container unless this says otherwise. */
    class?: string;
}
declare function $$render<T>(): {
    props: SearchPickerProps<T>;
    exports: {};
    bindings: "";
    slots: {};
    events: {};
};
declare class __sveltets_Render<T> {
    props(): ReturnType<typeof $$render<T>>['props'];
    events(): ReturnType<typeof $$render<T>>['events'];
    slots(): ReturnType<typeof $$render<T>>['slots'];
    bindings(): "";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <T>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<T>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<T>['props']>, ReturnType<__sveltets_Render<T>['events']>, ReturnType<__sveltets_Render<T>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<T>['bindings']>;
    } & ReturnType<__sveltets_Render<T>['exports']>;
    <T>(internal: unknown, props: ReturnType<__sveltets_Render<T>['props']> & {}): ReturnType<__sveltets_Render<T>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any>['bindings']>;
}
declare const SearchPicker: $$IsomorphicComponent;
type SearchPicker<T> = InstanceType<typeof SearchPicker<T>>;
export default SearchPicker;
