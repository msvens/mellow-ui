import { fireEvent, render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Table from './Table.svelte';
import type { TableColumn } from './table.js';

interface Row {
	id: number;
	name: string;
}

const data: Row[] = ['Carl', 'Anna', 'Bo'].map((name, id) => ({ id, name }));
const columns: TableColumn<Row>[] = [
	{ id: 'id', header: 'No', accessor: 'id' },
	{ id: 'name', header: 'Name', accessor: 'name', sortValue: (r) => r.name }
];
const props = { data, columns, getRowKey: (r: Row) => r.id, empty: 'No players' };

const rows = () => screen.getAllByRole('row').slice(1);
const shown = () => rows().map((row) => row.lastElementChild!.textContent!.trim());
const header = (name: string) => screen.getByRole('columnheader', { name });

afterEach(() => vi.restoreAllMocks());

describe('Table', () => {
	it('shows the rows, or the empty text', async () => {
		const { rerender } = render(Table<Row>, props);
		expect(shown()).toEqual(['Carl', 'Anna', 'Bo']);
		await rerender({ data: [] });
		expect(screen.queryByRole('table')).toBeNull();
		expect(screen.getByText('No players')).toBeInTheDocument();
	});

	it('shows an error instead of the table, read out', () => {
		render(Table<Row>, { ...props, error: 'Could not load the players' });
		expect(screen.queryByRole('table')).toBeNull();
		expect(screen.getByRole('alert')).toHaveTextContent('Could not load the players');
	});

	it('dims its rows while a new list is on its way, and says so', async () => {
		const { rerender } = render(Table<Row>, { ...props, loading: 'Loading…' });
		expect(screen.getByRole('table')).toHaveAttribute('aria-busy', 'true');
		expect(screen.getAllByRole('rowgroup')[1]).toHaveClass('opacity-50');
		expect(screen.getByRole('status')).toHaveTextContent('Loading…');
		await rerender({ loading: undefined });
		expect(screen.getByRole('table')).not.toHaveAttribute('aria-busy');
		expect(screen.getAllByRole('rowgroup')[1]).not.toHaveClass('opacity-50');
		expect(screen.getByRole('status')).toHaveTextContent('');
	});

	it('takes the place of the table while there are no rows yet', async () => {
		const { rerender } = render(Table<Row>, { ...props, data: [], loading: 'Loading…' });
		expect(screen.getByRole('status')).toHaveTextContent('Loading…');
		expect(screen.queryByRole('table')).toBeNull();
		expect(screen.queryByText('No players')).toBeNull();
		await rerender({ data, loading: undefined });
		expect(screen.getByRole('table')).toBeInTheDocument();
		expect(screen.getByRole('status')).toHaveTextContent('');
	});

	it('takes a snippet for empty', () => {
		const empty = createRawSnippet(() => ({ render: () => '<b>Nothing yet</b>' }));
		render(Table<Row>, { ...props, data: [], empty });
		expect(screen.getByText('Nothing yet')).toBeInTheDocument();
	});

	it('sorts with a button, and says how in aria-sort', async () => {
		render(Table<Row>, props);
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

	it('shades a sortable header cell as a whole', () => {
		render(Table<Row>, props);
		expect(header('Name')).toHaveClass('hover:bg-surface-hover', 'relative');
		expect(screen.getByRole('button', { name: 'Name' })).toHaveClass('after:inset-0');
		expect(header('No')).not.toHaveClass('hover:bg-surface-hover');
	});

	it('keys rows by their place in the data, which sorting keeps', async () => {
		const places: number[] = [];
		render(Table<Row>, {
			...props,
			getRowKey: (row: Row, place: number) => (places.push(place), `${row.name}-${place}`)
		});
		await fireEvent.click(screen.getByRole('button', { name: 'Name' }));
		expect(places.slice(-3)).toEqual([1, 2, 0]);
	});

	it('hides columns below a breakpoint', () => {
		render(Table<Row>, {
			...props,
			columns: [
				{ ...columns[0], hideBelow: 'sm' },
				{ ...columns[1], hideOnPhone: true }
			]
		});
		expect(header('No')).toHaveClass('hidden', 'sm:table-cell');
		expect(header('Name')).toHaveClass('hidden', 'md:table-cell');
	});

	it('starts with the default sort', () => {
		render(Table<Row>, { ...props, defaultSort: { columnId: 'name', direction: 'asc' } });
		expect(shown()).toEqual(['Anna', 'Bo', 'Carl']);
	});

	it('draws dividers only in the original order', async () => {
		render(Table<Row>, { ...props, rowDivider: (_: Row, index: number) => index === 0 });
		expect(rows()[0]).toHaveClass('border-b-2');
		expect(rows()[1]).not.toHaveClass('border-b-2');
		await fireEvent.click(screen.getByRole('button', { name: 'Name' }));
		for (const row of rows()) expect(row).not.toHaveClass('border-b-2');
	});

	describe('row clicks', () => {
		const link = createRawSnippet<[Row]>((row) => ({
			render: () => `<a href="#row"><span>${row().name}</span></a>`
		}));

		it('reports the row', async () => {
			const onRowClick = vi.fn();
			render(Table<Row>, { ...props, onRowClick });
			await fireEvent.click(screen.getByText('Anna'));
			expect(onRowClick).toHaveBeenCalledExactlyOnceWith(data[1]);
		});

		it('leaves links in the row alone', async () => {
			const onRowClick = vi.fn();
			render(Table<Row>, { ...props, onRowClick, columns: [{ id: 'name', cell: link }] });
			await fireEvent.click(screen.getByText('Anna'));
			expect(onRowClick).not.toHaveBeenCalled();
		});

		it('ignores the end of a text selection', async () => {
			const onRowClick = vi.fn();
			vi.spyOn(window, 'getSelection').mockReturnValue({
				toString: () => 'Ann'
			} as Selection);
			render(Table<Row>, { ...props, onRowClick });
			await fireEvent.click(screen.getByText('Anna'));
			expect(onRowClick).not.toHaveBeenCalled();
		});
	});

	describe('paging', () => {
		const many = Array.from({ length: 25 }, (_, id) => ({ id, name: `p${99 - id}` }));
		const paged = { ...props, data: many, pageSize: 10 };
		const current = () => document.querySelector('[aria-current=page]')?.textContent;

		it('shows one page at a time', async () => {
			render(Table<Row>, paged);
			expect(rows()).toHaveLength(10);
			expect(screen.getByText('1–10 of 25')).toBeInTheDocument();
			expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();

			await fireEvent.click(screen.getByRole('button', { name: '3' }));
			expect(rows()).toHaveLength(5);
			expect(screen.getByText('21–25 of 25')).toBeInTheDocument();
			expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
		});

		it('sorts every row, not only the page, and goes back to the first page', async () => {
			render(Table<Row>, paged);
			await fireEvent.click(screen.getByRole('button', { name: '2' }));
			await fireEvent.click(screen.getByRole('button', { name: 'Name' }));
			expect(current()).toBe('1');
			expect(shown()[0]).toBe('p75');
		});

		it('moves to the last page when there are fewer rows, and stays put otherwise', async () => {
			const { rerender } = render(Table<Row>, paged);
			await fireEvent.click(screen.getByRole('button', { name: '3' }));
			await rerender({ data: [...many] });
			expect(current()).toBe('3');
			await rerender({ data: many.slice(0, 12) });
			expect(current()).toBe('2');
			expect(rows()).toHaveLength(2);
		});

		it('has no page buttons when everything fits', () => {
			render(Table<Row>, { ...props, pageSize: 10 });
			expect(screen.queryByRole('navigation')).toBeNull();
		});

		it('counts dividers across pages', async () => {
			render(Table<Row>, { ...paged, rowDivider: (_: Row, index: number) => index === 11 });
			await fireEvent.click(screen.getByRole('button', { name: '2' }));
			expect(rows()[1]).toHaveClass('border-b-2');
		});
	});
});
