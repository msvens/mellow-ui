/** Each click on a header: the first direction, the other one, then the original order. */
export function nextSort(current, column) {
    const first = column.firstSort ?? 'asc';
    if (current?.columnId !== column.id)
        return { columnId: column.id, direction: first };
    if (current.direction !== first)
        return null;
    return { columnId: column.id, direction: first === 'asc' ? 'desc' : 'asc' };
}
export function sortRows(rows, columns, sort) {
    const column = columns.find((c) => c.id === sort?.columnId);
    const value = column?.sortValue;
    if (!sort || !value)
        return rows;
    const compare = column.compare ??
        ((a, b) => {
            const [x, y] = [value(a), value(b)];
            return x < y ? -1 : x > y ? 1 : 0;
        });
    const sign = sort.direction === 'asc' ? 1 : -1;
    const isEmpty = (row) => value(row) == null;
    const filled = rows.filter((row) => !isEmpty(row));
    filled.sort((a, b) => sign * compare(a, b));
    return [...filled, ...rows.filter(isEmpty)];
}
export function pageCount(totalRows, pageSize) {
    return Math.max(1, Math.ceil(totalRows / pageSize));
}
/** Keeps a page in range, so fewer rows lead to the last real page rather than an empty one. */
export function clampPage(page, totalRows, pageSize) {
    return Math.min(Math.max(1, page), pageCount(totalRows, pageSize));
}
/** The cell's text, or a dash when there is no value. */
export function cellText(row, { accessor }) {
    const value = typeof accessor === 'function'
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
export function pageTokens(current, total) {
    const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
    if (total <= 7)
        return range(1, total);
    if (current <= 4)
        return [...range(1, 5), null, total];
    if (current >= total - 3)
        return [1, null, ...range(total - 4, total)];
    return [1, null, ...range(current - 1, current + 1), null, total];
}
