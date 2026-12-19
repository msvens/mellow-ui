import { render, screen } from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Tooltip from './Tooltip.svelte';
/** jsdom has no layout, so give the anchor a box. Its window is 1024 wide. */
function anchorAt(left, top) {
    const el = document.createElement('button');
    vi.spyOn(el, 'getBoundingClientRect').mockReturnValue(new DOMRect(left, top, 40, 40));
    return el;
}
afterEach(() => vi.restoreAllMocks());
describe('Tooltip', () => {
    it('shows the title only while open', async () => {
        const { rerender } = render(Tooltip, {
            props: { anchor: anchorAt(0, 0), open: false, title: 'Home' }
        });
        expect(screen.queryByRole('tooltip')).toBeNull();
        await rerender({ open: true });
        expect(screen.getByRole('tooltip')).toHaveTextContent('Home');
    });
    it('shows nothing for an empty title', () => {
        render(Tooltip, { props: { anchor: anchorAt(0, 0), open: true, title: '' } });
        expect(screen.queryByRole('tooltip')).toBeNull();
    });
    it('is centred below the anchor', () => {
        vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(100);
        render(Tooltip, { props: { anchor: anchorAt(200, 50), open: true, title: 'Home' } });
        expect(screen.getByRole('tooltip')).toHaveStyle({ top: '94px', left: '170px' });
    });
    it('stays on screen next to the edge', () => {
        vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(100);
        render(Tooltip, { props: { anchor: anchorAt(984, 50), open: true, title: 'Home' } });
        expect(screen.getByRole('tooltip')).toHaveStyle({ left: '916px' });
    });
});
