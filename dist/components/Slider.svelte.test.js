import { fireEvent, render, screen } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import Slider from './Slider.svelte';
const slider = () => screen.getByRole('slider');
describe('Slider', () => {
    it('is a range input named by its label', () => {
        render(Slider, { label: 'Weight', value: 40, min: 0, max: 100, step: 5 });
        const input = screen.getByRole('slider', { name: 'Weight' });
        expect(input).toHaveAttribute('type', 'range');
        expect(input).toHaveAttribute('min', '0');
        expect(input).toHaveAttribute('max', '100');
        expect(input).toHaveAttribute('step', '5');
        expect(input).toHaveValue('40');
    });
    it('passes other attributes on, aria-label among them', () => {
        render(Slider, { 'aria-label': 'Balance', name: 'balance', value: 3 });
        expect(screen.getByRole('slider', { name: 'Balance' })).toHaveAttribute('name', 'balance');
    });
    // The ranking in top-athletes follows the slider while it is dragged.
    it('calls oninput while it moves', async () => {
        const oninput = vi.fn();
        render(Slider, { 'aria-label': 'Weight', value: 10, oninput });
        await fireEvent.input(slider(), { target: { value: '30' } });
        expect(oninput).toHaveBeenCalledOnce();
        expect(slider()).toHaveValue('30');
    });
    it('shows the value as the app writes it, and reads that out instead of the number', () => {
        render(Slider, {
            label: 'Weight',
            value: 0,
            valueText: (value) => (value === 0 ? 'Off' : `${value}%`)
        });
        expect(screen.getByText('Off')).toBeInTheDocument();
        expect(slider()).toHaveAttribute('aria-valuetext', 'Off');
    });
    it('shows no value without valueText', () => {
        render(Slider, { label: 'Weight', value: 40 });
        expect(slider()).not.toHaveAttribute('aria-valuetext');
        expect(screen.queryByText('40')).toBeNull();
    });
    it('reads its end labels and hint out with it', () => {
        render(Slider, {
            label: 'Balance',
            value: 50,
            startLabel: 'Peak',
            endLabel: 'Longevity',
            hint: 'Where a career counts most'
        });
        expect(slider()).toHaveAccessibleDescription('Peak Longevity Where a career counts most');
    });
    it('fills the track up to the value', () => {
        render(Slider, { 'aria-label': 'Weight', value: 25, min: 0, max: 200 });
        expect(slider().style.getPropertyValue('--fill')).toBe('12.5%');
    });
    // A weight that is switched off stays where it was, and can be moved to switch it on again.
    it('fades when inactive, and can still be moved', () => {
        render(Slider, { 'aria-label': 'Weight', value: 40, inactive: true });
        expect(slider()).toHaveClass('opacity-50');
        expect(slider()).toBeEnabled();
    });
});
