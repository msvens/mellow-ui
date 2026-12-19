import { fireEvent, render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Table from './Table.svelte';
const data = ['Carl', 'Anna', 'Bo'].map((name, id) => ({ id, name }));
const columns = [
    { id: 'id', header: 'No', accessor: 'id' },
    { id: 'name', header: 'Name', accessor: 'name', sortValue: (r) => r.name }
];
const props = { data, columns, getRowKey: (r) => r.id, empty: 'No players' };
const rows = () => screen.getAllByRole('row').slice(1);
const shown = () => rows().map((row) => row.lastElementChild.textContent.trim());
const header = (name) => screen.getByRole('columnheader', { name });
afterEach(() => vi.restoreAllMocks());
describe('Table', () => {
    it('shows the rows, or the empty text', async () => {
        const { rerender } = render((Table), props);
        expect(shown()).toEqual(['Carl', 'Anna', 'Bo']);
        await rerender({ data: [] });
        expect(screen.queryByRole('table')).toBeNull();
        expect(screen.getByText('No players')).toBeInTheDocument();
    });
    it('takes a snippet for empty', () => {
        const empty = createRawSnippet(() => ({ render: () => '<b>Nothing yet</b>' }));
        render((Table), { ...props, data: [], empty });
        expect(screen.getByText('Nothing yet')).toBeInTheDocument();
    });
    it('sorts with a button, and says how in aria-sort', async () => {
        render((Table), props);
        expect(header('No')).not.toHaveAttribute('aria-sort');
        expect(header('Name')).toHaveAttribute('aria-sort', 'none');
        const button = screen.getByRole('button', { name: 'Name' });
        await fireEvent.click(button);
        expect(shown()).toEqual(['Anna', 'Bo', 'Carl']);
        expect(header('Name')).toHaveAttribute('aria-sort', 'ascending');
        await fireEvent.click(button);
        expect(shown()).toEqual(['Carl', 'Bo', 'Anna']);
        expect(header('Name')).toHaveAttribute('aria-sort', 'descending');
        await fireEvent.click(button);
        expect(shown()).toEqual(['Carl', 'Anna', 'Bo']);
    });
    it('starts with the default sort', () => {
        render((Table), { ...props, defaultSort: { columnId: 'name', direction: 'asc' } });
        expect(shown()).toEqual(['Anna', 'Bo', 'Carl']);
    });
    it('draws dividers only in the original order', async () => {
        render((Table), { ...props, rowDivider: (_, index) => index === 0 });
        expect(rows()[0]).toHaveClass('border-b-2');
        expect(rows()[1]).not.toHaveClass('border-b-2');
        await fireEvent.click(screen.getByRole('button', { name: 'Name' }));
        for (const row of rows())
            expect(row).not.toHaveClass('border-b-2');
    });
    describe('row clicks', () => {
        const link = createRawSnippet((row) => ({
            render: () => `<a href="#row"><span>${row().name}</span></a>`
        }));
        it('reports the row', async () => {
            const onRowClick = vi.fn();
            render((Table), { ...props, onRowClick });
            await fireEvent.click(screen.getByText('Anna'));
            expect(onRowClick).toHaveBeenCalledExactlyOnceWith(data[1]);
        });
        it('leaves links in the row alone', async () => {
            const onRowClick = vi.fn();
            render((Table), { ...props, onRowClick, columns: [{ id: 'name', cell: link }] });
            await fireEvent.click(screen.getByText('Anna'));
            expect(onRowClick).not.toHaveBeenCalled();
        });
        it('ignores the end of a text selection', async () => {
            const onRowClick = vi.fn();
            vi.spyOn(window, 'getSelection').mockReturnValue({
                toString: () => 'Ann'
            });
            render((Table), { ...props, onRowClick });
            await fireEvent.click(screen.getByText('Anna'));
            expect(onRowClick).not.toHaveBeenCalled();
        });
    });
    describe('paging', () => {
        const many = Array.from({ length: 25 }, (_, id) => ({ id, name: `p${99 - id}` }));
        const paged = { ...props, data: many, pageSize: 10 };
        const current = () => document.querySelector('[aria-current=page]')?.textContent;
        it('shows one page at a time', async () => {
            render((Table), paged);
            expect(rows()).toHaveLength(10);
            expect(screen.getByText('1–10 of 25')).toBeInTheDocument();
            expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();
            await fireEvent.click(screen.getByRole('button', { name: '3' }));
            expect(rows()).toHaveLength(5);
            expect(screen.getByText('21–25 of 25')).toBeInTheDocument();
            expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
        });
        it('sorts every row, not only the page, and goes back to the first page', async () => {
            render((Table), paged);
            await fireEvent.click(screen.getByRole('button', { name: '2' }));
            await fireEvent.click(screen.getByRole('button', { name: 'Name' }));
            expect(current()).toBe('1');
            expect(shown()[0]).toBe('p75');
        });
        it('moves to the last page when there are fewer rows, and stays put otherwise', async () => {
            const { rerender } = render((Table), paged);
            await fireEvent.click(screen.getByRole('button', { name: '3' }));
            await rerender({ data: [...many] });
            expect(current()).toBe('3');
            await rerender({ data: many.slice(0, 12) });
            expect(current()).toBe('2');
            expect(rows()).toHaveLength(2);
        });
        it('has no page buttons when everything fits', () => {
            render((Table), { ...props, pageSize: 10 });
            expect(screen.queryByRole('navigation')).toBeNull();
        });
        it('counts dividers across pages', async () => {
            render((Table), { ...paged, rowDivider: (_, index) => index === 11 });
            await fireEvent.click(screen.getByRole('button', { name: '2' }));
            expect(rows()[1]).toHaveClass('border-b-2');
        });
    });
});
