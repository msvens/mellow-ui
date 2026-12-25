export interface SelectOption<T> {
    /** What `value` becomes when it is chosen. */
    value: T;
    /** Its text, also shown on the field once chosen. */
    label: string;
    /** A second, smaller line. */
    subtitle?: string;
    /** Heading to show it under. Options with the same group must follow each other. */
    group?: string;
    /** It can't be chosen. */
    disabled?: boolean;
    /** Shown on hover, e.g. the whole of a label that gets cut off. */
    title?: string;
}
export interface SelectLabels {
    /** Placeholder and accessible name of the search field. */
    search: string;
    /** Shown when the search matches nothing. */
    noResults: string;
    /** Shown below the list while searching. */
    count: (shown: number, total: number) => string;
}
export interface OptionRun<T> {
    group?: string;
    /** With their place in the whole list, which the keyboard goes by. */
    options: {
        option: SelectOption<T>;
        index: number;
    }[];
}
/** Splits the options at each change of group, so that a heading is shown once. */
export declare function groupOptions<T>(options: readonly SelectOption<T>[]): OptionRun<T>[];
/** Options with the text in their label or subtitle, whatever the case. */
export declare function searchOptions<T>(options: readonly SelectOption<T>[], text: string): readonly SelectOption<T>[];
/** The first option that can be chosen, from `start` and on in steps of `step`. -1 if none. */
export declare function findEnabled<T>(options: readonly SelectOption<T>[], start: number, step: 1 | -1): number;
/** Where typing `text` on a closed or plain list goes: the next label that starts with it. */
export declare function findByTyping<T>(options: readonly SelectOption<T>[], text: string, from: number): number;
