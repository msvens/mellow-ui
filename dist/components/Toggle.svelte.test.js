import { fireEvent, render, screen } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import Toggle from './Toggle.svelte';
describe('Toggle', () => {
    it('is a switch named by its label, and turns on and off', async () => {
        render(Toggle, { label: 'Live updates' });
        const toggle = screen.getByRole('switch', { name: 'Live updates' });
        expect(toggle).not.toBeChecked();
        await fireEvent.click(toggle);
        expect(toggle).toBeChecked();
    });
    it('puts the label after the switch, or before it', () => {
        /** Where the label's text is, relative to the switch. */
        const textFirst = () => {
            const html = screen.getByRole('switch').closest('label').innerHTML;
            return html.indexOf('Live updates') < html.indexOf('<input');
        };
        const { unmount } = render(Toggle, { label: 'Live updates' });
        expect(textFirst()).toBe(false);
        unmount();
        render(Toggle, { label: 'Live updates', labelPosition: 'start' });
        expect(textFirst()).toBe(true);
    });
});
