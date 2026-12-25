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
export function nextSort<T>(current: TableSort | null, column: TableColumn<T>): TableSort | null {
	const first = column.firstSort ?? 'asc';
	if (current?.columnId !== column.id) return { columnId: column.id, direction: first };
	if (current.direction !== first) return null;
	return { columnId: column.id, direction: first === 'asc' ? 'desc' : 'asc' };
}

export function sortRows<T>(rows: T[], columns: TableColumn<T>[], sort: TableSort | null): T[] {
	const column = columns.find((c) => c.id === sort?.columnId);
	const value = column?.sortValue;
	if (!sort || !value) return rows;

	const compare =
		column.compare ??
		((a: T, b: T) => {
			const [x, y] = [value(a)!, value(b)!];
			return x < y ? -1 : x > y ? 1 : 0;
		});
	const sign = sort.direction === 'asc' ? 1 : -1;
	const isEmpty = (row: T) => value(row) == null;

	const filled = rows.filter((row) => !isEmpty(row));
	filled.sort((a, b) => sign * compare(a, b));
	return [...filled, ...rows.filter(isEmpty)];
}

export function pageCount(totalRows: number, pageSize: number): number {
	return Math.max(1, Math.ceil(totalRows / pageSize));
}

/** Keeps a page in range, so fewer rows lead to the last real page rather than an empty one. */
export function clampPage(page: number, totalRows: number, pageSize: number): number {
	return Math.min(Math.max(1, page), pageCount(totalRows, pageSize));
}

/** The cell's text, or a dash when there is no value. */
export function cellText<T>(row: T, { accessor }: TableColumn<T>): string {
	const value =
		typeof accessor === 'function'
			? accessor(row)
			: accessor !== undefined
				? row[accessor]
				: undefined;
	return value == null ? '–' : String(value);
}

/**
 * The page buttons: the first, the last and those around `current`, with `null` for a gap. Always
 * seven entries from eight pages up, so the buttons stay put while paging.
 */
export function pageTokens(current: number, total: number): (number | null)[] {
	const range = (from: number, to: number) =>
		Array.from({ length: to - from + 1 }, (_, i) => from + i);
	if (total <= 7) return range(1, total);
	if (current <= 4) return [...range(1, 5), null, total];
	if (current >= total - 3) return [1, null, ...range(total - 4, total)];
	return [1, null, ...range(current - 1, current + 1), null, total];
}
