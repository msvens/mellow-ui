import type { Snippet } from 'svelte';
export type TableAlign = 'left' | 'center' | 'right';
/** Row height and text size from the `md` breakpoint up. */
export type TableDensity = 'compact' | 'normal' | 'comfortable';
/** Text size on phones: 12px, or 10px for tables that would otherwise be too wide. */
export type TablePhoneDensity = 'compact' | 'micro';
/** Column widths on phones: by content, or equal shares for columns without a width. */
export type TablePhoneLayout = 'auto' | 'fixed';
export interface TableSort {
    columnId: string;
    direction: 'asc' | 'desc';
}
export interface TableColumn<T> {
    /** Unique among the columns. `defaultSort` names one. */
    id: string;
    /** The header's text. */
    header?: string;
    /** For a header that needs markup. Gets its column, so one snippet can serve several. */
    headerSnippet?: Snippet<[TableColumn<T>]>;
    /** The cell's text: a property name, or a function of the row. */
    accessor?: keyof T | ((row: T) => unknown);
    /** For a cell that needs markup, such as a link. Wins over `accessor`. */
    cell?: Snippet<[T]>;
    /** Of the header and the cells. `right` for numbers. */
    align?: TableAlign;
    /** Keeps the cells on one line. */
    noWrap?: boolean;
    /** Hides the column below `md`. The same as `hideBelow: 'md'`. */
    hideOnPhone?: boolean;
    /** Hides the column on screens narrower than this breakpoint. */
    hideBelow?: 'sm' | 'md';
    /** Keeps the column in view while the table scrolls sideways. */
    sticky?: 'left' | 'right';
    /** CSS width, e.g. `28%`. */
    width?: string;
    /** For the header cell. */
    headerClass?: string;
    /** For each cell in the column. */
    cellClass?: string;
    /** Makes the column sortable, by this value. Rows without one always come last. */
    sortValue?: (row: T) => string | number | null | undefined;
    /** Orders two rows ascending where comparing `sortValue`s gets it wrong, as with å, ä and ö. */
    compare?: (a: T, b: T) => number;
    /** Direction of the first click. Use `desc` where the highest is the interesting end. */
    firstSort?: TableSort['direction'];
}
export interface TablePageLabels {
    /** Accessible name of the page buttons as a group. */
    pages: string;
    previous: string;
    next: string;
    /** The line above the table. */
    range: (first: number, last: number, total: number) => string;
}
/** Each click on a header: the first direction, the other one, then the original order. */
export declare function nextSort<T>(current: TableSort | null, column: TableColumn<T>): TableSort | null;
export declare function sortRows<T>(rows: T[], columns: TableColumn<T>[], sort: TableSort | null): T[];
export declare function pageCount(totalRows: number, pageSize: number): number;
/** Keeps a page in range, so fewer rows lead to the last real page rather than an empty one. */
export declare function clampPage(page: number, totalRows: number, pageSize: number): number;
/** The cell's text, or a dash when there is no value. */
export declare function cellText<T>(row: T, { accessor }: TableColumn<T>): string;
/**
 * The page buttons: the first, the last and those around `current`, with `null` for a gap. Always
 * seven entries from eight pages up, so the buttons stay put while paging.
 */
export declare function pageTokens(current: number, total: number): (number | null)[];
