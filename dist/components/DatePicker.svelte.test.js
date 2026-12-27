import { fireEvent, render, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import DatePicker from './DatePicker.svelte';
beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 19, 12) });
});
afterEach(() => vi.useRealTimers());
const trigger = () => screen.getByLabelText(/Date/, { selector: 'button[aria-haspopup]' });
const isOpen = () => screen.queryByRole('dialog') !== null;
const click = (name) => fireEvent.click(screen.getByRole('button', { name }));
const key = (name, init = {}) => fireEvent.keyDown(document.activeElement, { key: name, ...init });
const focused = () => document.activeElement.dataset.date;
describe('DatePicker', () => {
    it('shows the date in the given language, or the placeholder', async () => {
        const { rerender } = render(DatePicker, { label: 'Date', placeholder: 'Any day' });
        expect(trigger()).toHaveTextContent('Any day');
        await rerender({ value: '2026-10-04', locale: 'sv' });
        expect(trigger()).toHaveTextContent('4 okt 2026');
    });
    it('opens at today, and picks a day', async () => {
        const onchange = vi.fn();
        render(DatePicker, { label: 'Date', name: 'date', onchange });
        await fireEvent.click(trigger());
        expect(focused()).toBe('2026-12-19');
        expect(document.activeElement).toHaveAttribute('aria-current', 'date');
        await click('Next month');
        await click(/Friday,? 1 January 2027/);
        expect(onchange).toHaveBeenCalledExactlyOnceWith('2027-01-01');
        expect(isOpen()).toBe(false);
        expect(trigger()).toHaveFocus();
        expect(document.querySelector('input[name=date]')).toHaveValue('2027-01-01');
    });
    it('moves by day, week, month and year from the keyboard', async () => {
        render(DatePicker, { label: 'Date', value: '2026-05-31' });
        trigger().focus();
        await key('ArrowDown');
        expect(focused()).toBe('2026-05-31');
        await key('ArrowRight');
        expect(focused()).toBe('2026-06-01');
        await key('ArrowDown');
        expect(focused()).toBe('2026-06-08');
        await key('End');
        expect(focused()).toBe('2026-06-14');
        await key('PageUp');
        expect(focused()).toBe('2026-05-14');
        await key('PageDown', { shiftKey: true });
        expect(focused()).toBe('2027-05-14');
        await key('Escape');
        expect(isOpen()).toBe(false);
        expect(trigger()).toHaveFocus();
    });
    it('goes to another month through the list of months', async () => {
        render(DatePicker, { label: 'Date', value: '2026-05-31' });
        await fireEvent.click(trigger());
        await click('May 2026');
        await click('Previous year');
        await click('February 2025');
        expect(isOpen()).toBe(true);
        expect(focused()).toBe('2025-02-01');
    });
    it('picks a month', async () => {
        const onchange = vi.fn();
        render(DatePicker, { label: 'Date', mode: 'month', value: '2026-05', onchange });
        expect(trigger()).toHaveTextContent('May 2026');
        await fireEvent.click(trigger());
        await key('ArrowDown');
        expect(focused()).toBe('2026-08-01');
        await click('August 2026');
        expect(onchange).toHaveBeenCalledExactlyOnceWith('2026-08');
    });
    it('stays within its limits', async () => {
        render(DatePicker, { label: 'Date', value: '2026-06-10', min: '2026-06-08', max: '2026-07' });
        await fireEvent.click(trigger());
        expect(screen.getByRole('button', { name: /Sunday,? 7 June 2026/ })).toBeDisabled();
        expect(screen.getByRole('button', { name: 'Previous month' })).toBeDisabled();
        await key('ArrowUp');
        expect(focused()).toBe('2026-06-08');
        await click('Next month');
        expect(screen.getByRole('button', { name: /Friday,? 31 July 2026/ })).toBeEnabled();
        expect(screen.getByRole('button', { name: /Saturday,? 1 August 2026/ })).toBeDisabled();
        expect(screen.getByRole('button', { name: 'Next month' })).toBeDisabled();
    });
    it('can be emptied only when that is allowed', async () => {
        const onchange = vi.fn();
        const { rerender } = render(DatePicker, { label: 'Date', value: '2026-06-10', onchange });
        await fireEvent.click(trigger());
        expect(screen.queryByRole('button', { name: 'Clear' })).toBeNull();
        await rerender({ clearable: true });
        await click('Clear');
        expect(onchange).toHaveBeenCalledExactlyOnceWith('');
        expect(trigger()).toHaveTextContent('Choose a date');
    });
    it('goes back to where it started when its form is reset', async () => {
        const form = document.body.appendChild(document.createElement('form'));
        render(DatePicker, {
            target: form,
            props: { label: 'Date', name: 'date', value: '2026-12-19' }
        });
        await fireEvent.click(trigger());
        await click('Next month');
        await click(/Friday,? 1 January 2027/);
        expect(form.querySelector('input[name=date]')).toHaveValue('2027-01-01');
        form.reset();
        await tick();
        expect(form.querySelector('input[name=date]')).toHaveValue('2026-12-19');
        form.remove();
    });
    it('has a hint, and an error that takes its place', async () => {
        const { rerender } = render(DatePicker, { label: 'Date', hint: 'The first day' });
        expect(trigger()).toHaveAccessibleDescription('The first day');
        await rerender({ error: 'Choose a date' });
        expect(trigger()).toHaveAccessibleDescription('Choose a date');
        expect(trigger()).toHaveAttribute('aria-invalid', 'true');
        expect(screen.queryByText('The first day')).toBeNull();
    });
});
