import { fireEvent, render, screen } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import Checkbox from './Checkbox.svelte';
import RadioGroup from './RadioGroup.svelte';
import Toggle from './Toggle.svelte';
describe.each([
    ['Checkbox', Checkbox, 'checkbox'],
    ['Toggle', Toggle, 'switch']
])('%s', (_, Component, role) => {
    it('binds, reports changes and works in a form', async () => {
        const bound = $state({ checked: false });
        const onchange = vi.fn();
        render(Component, {
            props: {
                label: 'News',
                name: 'news',
                onchange,
                get checked() {
                    return bound.checked;
                },
                set checked(next) {
                    bound.checked = next;
                }
            }
        });
        const input = screen.getByRole(role, { name: 'News' });
        expect(input).toHaveAttribute('name', 'news');
        await fireEvent.click(screen.getByText('News'));
        expect(bound.checked).toBe(true);
        expect(input).toBeChecked();
        expect(onchange).toHaveBeenCalledOnce();
    });
    it('can be disabled', () => {
        render(Component, { label: 'News', disabled: true });
        expect(screen.getByRole(role)).toBeDisabled();
    });
});
describe('RadioGroup', () => {
    const options = [
        { value: 1, label: 'One' },
        { value: 2, label: 'Two' },
        { value: 3, label: 'Three', disabled: true }
    ];
    it('binds the chosen value with its own type', async () => {
        const bound = $state({ value: 1 });
        render((RadioGroup), {
            props: {
                label: 'Size',
                options,
                get value() {
                    return bound.value;
                },
                set value(next) {
                    bound.value = next;
                }
            }
        });
        expect(screen.getByRole('radiogroup', { name: 'Size' })).toBeInTheDocument();
        expect(screen.getByLabelText('One')).toBeChecked();
        await fireEvent.click(screen.getByLabelText('Two'));
        expect(bound.value).toBe(2);
        expect(screen.getByLabelText('One')).not.toBeChecked();
        expect(screen.getByLabelText('Three')).toBeDisabled();
    });
    it('keeps two groups apart, unless they are named', () => {
        render((RadioGroup), { label: 'A', options });
        render((RadioGroup), { label: 'B', options });
        const names = screen.getAllByLabelText('One').map((r) => r.name);
        expect(names[0]).not.toBe(names[1]);
        render((RadioGroup), { label: 'C', options, name: 'size' });
        expect(screen.getAllByLabelText('One')[2]).toHaveAttribute('name', 'size');
    });
});
