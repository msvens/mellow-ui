import { describe, expect, it } from 'vitest';
import { cellText, clampPage, nextSort, pageTokens, sortRows } from './table.js';
const name = { id: 'name', accessor: 'name', sortValue: (r) => r.name };
const rating = {
    id: 'rating',
    accessor: 'rating',
    sortValue: (r) => r.rating,
    firstSort: 'desc'
};
const names = (rows) => rows.map((r) => r.name).join(' ');
const by = (columnId, direction) => ({ columnId, direction });
describe('nextSort', () => {
    it('goes through both directions and back to the original order', () => {
        const first = nextSort(null, name);
        expect(first).toEqual(by('name', 'asc'));
        const second = nextSort(first, name);
        expect(second).toEqual(by('name', 'desc'));
        expect(nextSort(second, name)).toBeNull();
    });
    it('starts in the direction the column asks for', () => {
        const first = nextSort(by('name', 'asc'), rating);
        expect(first).toEqual(by('rating', 'desc'));
        expect(nextSort(first, rating)).toEqual(by('rating', 'asc'));
    });
});
describe('sortRows', () => {
    const rows = [
        { name: 'b', rating: 10 },
        { name: 'x', rating: null },
        { name: 'a', rating: 9 },
        { name: 'y' },
        { name: 'c', rating: 100 }
    ];
    it('sorts numbers as numbers, with missing values last in both directions', () => {
        expect(names(sortRows(rows, [rating], by('rating', 'asc')))).toBe('a b c x y');
        expect(names(sortRows(rows, [rating], by('rating', 'desc')))).toBe('c b a x y');
    });
    it('leaves the original array alone', () => {
        sortRows(rows, [name], by('name', 'asc'));
        expect(names(rows)).toBe('b x a y c');
    });
    it('keeps the order without a sort, or for a column that is gone', () => {
        expect(sortRows(rows, [name], null)).toBe(rows);
        expect(sortRows(rows, [name], by('gone', 'asc'))).toBe(rows);
    });
    it('uses compare when the column has one', () => {
        const swedish = { ...name, compare: (a, b) => a.name.localeCompare(b.name, 'sv') };
        const people = [{ name: 'Ö' }, { name: 'Ä' }, { name: 'Å' }, { name: 'Z' }];
        expect(names(sortRows(people, [swedish], by('name', 'asc')))).toBe('Z Å Ä Ö');
        expect(names(sortRows(people, [swedish], by('name', 'desc')))).toBe('Ö Ä Å Z');
    });
});
it('keeps the page in range', () => {
    expect(clampPage(5, 25, 10)).toBe(3);
    expect(clampPage(0, 25, 10)).toBe(1);
    expect(clampPage(2, 0, 10)).toBe(1);
});
it('reads a cell from a property or a function, with a dash for nothing', () => {
    expect(cellText({ name: 'a', rating: 0 }, rating)).toBe('0');
    expect(cellText({ name: 'a' }, rating)).toBe('–');
    expect(cellText({ name: 'a' }, { id: 'x', accessor: (r) => r.name + '!' })).toBe('a!');
});
it.each([
    [1, 5, '1 2 3 4 5'],
    [1, 20, '1 2 3 4 5 … 20'],
    [4, 20, '1 2 3 4 5 … 20'],
    [5, 20, '1 … 4 5 6 … 20'],
    [17, 20, '1 … 16 17 18 19 20'],
    [20, 20, '1 … 16 17 18 19 20']
])('on page %i of %i shows %s', (page, pages, expected) => {
    expect(pageTokens(page, pages)
        .map((t) => t ?? '…')
        .join(' ')).toBe(expected);
});
