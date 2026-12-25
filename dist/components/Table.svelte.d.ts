import type { Snippet } from 'svelte';
import type { TableColumn, TableDensity, TablePageLabels, TablePhoneDensity, TablePhoneLayout, TableSort } from './table.js';
export interface TableProps<T> {
    /** The rows, in their original order. */
    data: T[];
    /** In order. Each says what goes in its cells. */
    columns: TableColumn<T>[];
    /** A key that stays with the row when it moves. `index` is its place in `data`, for rows without an id. */
    getRowKey: (row: T, index: number) => string | number;
    /** Shown instead of the table when there are no rows. */
    empty: string | Snippet;
    /**
     * While a new list is coming, e.g. "Loading…". Shown in place of the table while there are no
     * rows; with rows, they are dimmed until it is gone, and screen readers hear it. Leave it out for
     * a refresh that should go unnoticed.
     */
    loading?: string;
    /** Why the rows couldn't be had. Shown instead of the table, and read out. */
    error?: string;
    /** The table's accessible name, where no heading says what it is. */
    label?: string;
    /**
     * Makes rows clickable with the pointer. Clicks on links and buttons in the row are left
     * alone. Put a real link in one of the cells for the keyboard.
     */
    onRowClick?: (row: T) => void;
    /**
     * Draws a heavier line under a row, to mark a cut-off. Only in the original order: the line
     * means nothing once the rows are sorted some other way.
     */
    rowDivider?: (row: T, index: number) => boolean;
    /** The sort to start with. After that it is the visitor's. */
    defaultSort?: TableSort;
    /** Rows per page. Without it every row is shown. */
    pageSize?: number;
    /**
     * The page buttons' accessible names and the range text, for another language. Only with
     * `pageSize`.
     */
    pageLabels?: TablePageLabels;
    density?: TableDensity;
    phoneDensity?: TablePhoneDensity;
    phoneLayout?: TablePhoneLayout;
    /** Shades every other row. */
    striped?: boolean;
    /** Highlight the row under the pointer. */
    hover?: boolean;
    /** For what is shown: the table, or the loading, error or empty text. */
    class?: string;
}
declare function $$render<T>(): {
    props: TableProps<T>;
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
declare const Table: $$IsomorphicComponent;
type Table<T> = InstanceType<typeof Table<T>>;
export default Table;
