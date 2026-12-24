import { fireEvent, render, screen } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import SearchPicker from './SearchPicker.svelte';
const players = [
    { id: 1, name: 'Anna Svensson', club: 'Norra' },
    { id: 2, name: 'Anna Berg' }
];
const settle = () => new Promise((resolve) => setTimeout(resolve, 0));
function setup(search, more = {}) {
    const onselect = vi.fn();
    render((SearchPicker), {
        ...more,
        search,
        onselect,
        getKey: (p) => p.id,
        optionLabel: (p) => p.name,
        optionDetail: (p) => p.club,
        label: 'Player',
        labels: { noResults: 'No players found' }
    });
    const field = screen.getByRole('combobox', { name: 'Player' });
    return { onselect, field };
}
async function type(field, text) {
    await fireEvent.input(field, { target: { value: text } });
}
describe('SearchPicker', () => {
    it('searches on Enter, lists the results, and picks one with the keyboard', async () => {
        const search = vi.fn(async () => players);
        const { field, onselect } = setup(search);
        await type(field, '  anna ');
        await fireEvent.keyDown(field, { key: 'Enter' });
        await settle();
        expect(search).toHaveBeenCalledWith('anna', { signal: expect.any(AbortSignal) });
        expect(field).toHaveAttribute('aria-expanded', 'true');
        expect(screen.getAllByRole('option')).toHaveLength(2);
        expect(screen.getByRole('option', { name: 'Anna Svensson Norra' })).toHaveTextContent('Anna Svensson · Norra');
        await fireEvent.keyDown(field, { key: 'ArrowDown' });
        expect(field).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: 'Anna Berg' }).id);
        await fireEvent.keyDown(field, { key: 'Enter' });
        expect(onselect).toHaveBeenCalledWith(players[1]);
        expect(field).toHaveValue('Anna Berg');
        expect(screen.queryByRole('listbox')).toBeNull();
    });
    it('searches with the button, which waits for text', async () => {
        const search = vi.fn(() => players);
        const { field } = setup(search);
        const button = screen.getByRole('button', { name: 'Search' });
        expect(button).toBeDisabled();
        await type(field, 'anna');
        await fireEvent.click(button);
        await settle();
        expect(search).toHaveBeenCalledOnce();
        await fireEvent.click(screen.getByRole('option', { name: /Anna Svensson/ }));
        expect(field).toHaveValue('Anna Svensson');
    });
    it('says when nothing was found, or the search failed', async () => {
        let fail = false;
        const { field } = setup(async () => {
            if (fail)
                throw new Error('down');
            return [];
        });
        await type(field, 'zz');
        await fireEvent.keyDown(field, { key: 'Enter' });
        await settle();
        expect(screen.getByRole('status')).toHaveTextContent('No players found');
        expect(screen.queryByRole('listbox')).toBeNull();
        fail = true;
        await fireEvent.keyDown(field, { key: 'Enter' });
        await settle();
        expect(screen.getByRole('status')).toHaveTextContent('The search failed');
    });
    it('closes the list on Escape', async () => {
        const { field } = setup(() => players);
        await type(field, 'anna');
        await fireEvent.keyDown(field, { key: 'Enter' });
        await settle();
        await fireEvent.keyDown(field, { key: 'Escape' });
        expect(screen.queryByRole('listbox')).toBeNull();
        await fireEvent.keyDown(field, { key: 'ArrowDown' });
        expect(screen.getByRole('listbox')).toBeInTheDocument();
    });
    describe('as the visitor types', () => {
        const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
        it('searches once they pause, from two characters, with no button', async () => {
            const search = vi.fn(async () => players);
            const { field } = setup(search, { searchOn: 'input', delay: 20 });
            expect(screen.queryByRole('button', { name: 'Search' })).toBeNull();
            expect(field).toHaveAttribute('aria-autocomplete', 'list');
            await type(field, 'a');
            await wait(40);
            expect(search).not.toHaveBeenCalled();
            await type(field, 'an');
            await type(field, 'ann');
            expect(search).not.toHaveBeenCalled();
            await wait(40);
            expect(search).toHaveBeenCalledOnce();
            expect(search).toHaveBeenCalledWith('ann', { signal: expect.any(AbortSignal) });
            expect(screen.getAllByRole('option')).toHaveLength(2);
            await fireEvent.keyDown(field, { key: 'Enter' });
            expect(field).toHaveValue('Anna Svensson');
            await wait(40);
            expect(search).toHaveBeenCalledOnce();
        });
        it('aborts a search that newer text replaces, and drops its answer', async () => {
            const signals = [];
            const { field } = setup(async (text, { signal }) => {
                signals.push(signal);
                await wait(text === 'ann' ? 60 : 5);
                return text === 'ann' ? players : [players[1]];
            }, { searchOn: 'input', delay: 5 });
            await type(field, 'ann');
            await wait(15);
            await type(field, 'anna b');
            await wait(100);
            expect(signals[0].aborted).toBe(true);
            expect(screen.getAllByRole('option')).toHaveLength(1);
        });
        it('closes the list when the text gets too short', async () => {
            const { field } = setup(() => players, { searchOn: 'input', delay: 5 });
            await type(field, 'ann');
            await wait(20);
            expect(screen.getByRole('listbox')).toBeInTheDocument();
            await type(field, 'a');
            expect(screen.queryByRole('listbox')).toBeNull();
        });
    });
});
