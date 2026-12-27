import { fireEvent, render, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import Select from './Select.svelte';
const options = [
    { value: 1, label: 'Alva' },
    { value: 2, label: 'Bo', disabled: true },
    { value: 3, label: 'Clara', subtitle: 'Captain' }
];
const trigger = () => screen.getByLabelText(/Player/, { selector: 'button' });
const option = (name) => screen.getByRole('option', { name });
const isOpen = () => screen.queryByRole('listbox') !== null;
const key = (name, target = document.activeElement) => fireEvent.keyDown(target, { key: name });
/** The option that the focused element points at. */
const active = () => document.getElementById(document.activeElement.getAttribute('aria-activedescendant') ?? '')
    ?.textContent;
describe('Select', () => {
    it('shows the chosen option, or the placeholder', async () => {
        const { rerender } = render((Select), {
            label: 'Player',
            options,
            placeholder: 'Anyone'
        });
        expect(trigger()).toHaveTextContent('Anyone');
        await rerender({ value: 3 });
        expect(trigger()).toHaveTextContent('Clara');
        expect(trigger()).toHaveAccessibleName('Player');
        await rerender({ value: null });
        expect(trigger()).toHaveTextContent('Anyone');
    });
    it('gives an option its title', async () => {
        render((Select), {
            label: 'Player',
            options: [{ value: 1, label: 'Stockholms SF', title: 'Stockholms Schackförbund' }]
        });
        await fireEvent.click(trigger());
        expect(option('Stockholms SF')).toHaveAttribute('title', 'Stockholms Schackförbund');
    });
    it('chooses with the mouse, and closes', async () => {
        const bound = $state({});
        const onchange = vi.fn();
        render((Select), {
            props: {
                label: 'Player',
                options,
                onchange,
                get value() {
                    return bound.value;
                },
                set value(next) {
                    bound.value = next;
                }
            }
        });
        await fireEvent.click(trigger());
        await fireEvent.click(option('Bo'));
        expect(isOpen()).toBe(true);
        await fireEvent.click(option(/Clara/));
        expect(bound.value).toBe(3);
        expect(onchange).toHaveBeenCalledExactlyOnceWith(3);
        expect(isOpen()).toBe(false);
        expect(trigger()).toHaveFocus();
    });
    it('works from the keyboard, past disabled options', async () => {
        render((Select), { label: 'Player', options, value: 1 });
        trigger().focus();
        await key('ArrowDown');
        expect(active()).toContain('Alva');
        await key('ArrowDown');
        expect(active()).toContain('Clara');
        await key('ArrowDown');
        expect(active()).toContain('Clara');
        await key('Home');
        expect(active()).toContain('Alva');
        await key('End');
        await key('Enter');
        expect(trigger()).toHaveTextContent('Clara');
    });
    it('jumps to an option when its first letter is typed', async () => {
        render((Select), { label: 'Player', options });
        trigger().focus();
        await key('c');
        expect(isOpen()).toBe(true);
        expect(active()).toContain('Clara');
        // Straight after, Space opens again rather than count as typing.
        await key('Enter');
        await key(' ');
        expect(isOpen()).toBe(true);
    });
    it('closes on Escape without telling what is around it', async () => {
        const outside = vi.fn();
        document.body.addEventListener('keydown', outside);
        render((Select), { label: 'Player', options });
        trigger().focus();
        await key('Enter');
        outside.mockClear();
        await key('Escape');
        expect(isOpen()).toBe(false);
        expect(outside).not.toHaveBeenCalled();
        await key('Escape');
        expect(outside).toHaveBeenCalledOnce();
        document.body.removeEventListener('keydown', outside);
    });
    it('closes on a click outside, and stays closed when disabled', async () => {
        const { rerender } = render((Select), { label: 'Player', options });
        await fireEvent.click(trigger());
        await fireEvent.click(document.body);
        expect(isOpen()).toBe(false);
        await rerender({ disabled: true });
        await key('ArrowDown', trigger());
        expect(isOpen()).toBe(false);
    });
    it('picks several, staying open, in the order of the options', async () => {
        const onchange = vi.fn();
        render((Select), {
            label: 'Player',
            options,
            // `render` can't pass on that this makes `value` an array.
            multiple: true,
            value: [3],
            name: 'player',
            onchange
        });
        await fireEvent.click(trigger());
        expect(screen.getByRole('listbox')).toHaveAttribute('aria-multiselectable', 'true');
        await fireEvent.click(option('Alva'));
        expect(onchange).toHaveBeenLastCalledWith([3, 1]);
        expect(trigger()).toHaveTextContent('Alva, Clara');
        expect(document.querySelectorAll('input[name=player]')).toHaveLength(2);
        await fireEvent.click(option(/Clara/));
        expect(onchange).toHaveBeenLastCalledWith([1]);
        expect(isOpen()).toBe(true);
    });
    describe('search', () => {
        const props = { label: 'Player', options, search: true };
        const field = () => screen.getByRole('combobox', { name: 'Search' });
        it('filters, and Enter takes the first match', async () => {
            const onchange = vi.fn();
            render((Select), { ...props, onchange });
            await fireEvent.click(trigger());
            expect(field()).toHaveFocus();
            await fireEvent.input(field(), { target: { value: 'capt' } });
            expect(screen.getAllByRole('option')).toHaveLength(1);
            expect(screen.getByText('1 of 3')).toBeInTheDocument();
            await key('Enter');
            expect(onchange).toHaveBeenCalledExactlyOnceWith(3);
            expect(trigger()).toHaveFocus();
        });
        it('says when nothing matches, and starts over next time', async () => {
            render((Select), props);
            await fireEvent.click(trigger());
            await fireEvent.input(field(), { target: { value: 'zzz' } });
            expect(screen.getByText('Nothing found')).toBeInTheDocument();
            await key('Enter');
            await key('Escape');
            await fireEvent.click(trigger());
            expect(screen.getAllByRole('option')).toHaveLength(3);
        });
        it('keeps the English default of any label left out', async () => {
            render((Select), { ...props, labels: { noResults: 'Inga träffar' } });
            await fireEvent.click(trigger());
            expect(field()).toHaveAccessibleName('Search');
            await fireEvent.input(field(), { target: { value: 'zzz' } });
            expect(screen.getByText('Inga träffar')).toBeInTheDocument();
        });
    });
    // SvelteKit's use:enhance resets the form after a successful action.
    it('goes back to where it started when its form is reset', async () => {
        const form = document.body.appendChild(document.createElement('form'));
        render((Select), {
            target: form,
            props: { label: 'Player', options, value: 1, name: 'player' }
        });
        await fireEvent.click(trigger());
        await fireEvent.click(option(/Clara/));
        expect(trigger()).toHaveTextContent('Clara');
        form.reset();
        await tick();
        expect(trigger()).toHaveTextContent('Alva');
        expect(form.querySelector('input[name=player]')).toHaveValue('1');
        form.remove();
    });
    it('has a hint, and an error that takes its place', async () => {
        const { rerender } = render((Select), {
            label: 'Player',
            options,
            hint: 'Who plays first'
        });
        expect(trigger()).toHaveAccessibleDescription('Who plays first');
        expect(trigger()).not.toHaveAttribute('aria-invalid');
        await rerender({ error: 'Choose a player' });
        expect(trigger()).toHaveAccessibleDescription('Choose a player');
        expect(trigger()).toHaveAttribute('aria-invalid', 'true');
        expect(trigger()).toHaveClass('border-danger-line');
        expect(screen.queryByText('Who plays first')).toBeNull();
    });
});
