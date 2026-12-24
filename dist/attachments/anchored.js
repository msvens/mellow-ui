/** Pixels between the anchor and the panel. */
const GAP = 4;
/** Pixels kept free at the edges of the screen. */
const MARGIN = 8;
/**
 * For a panel that is rendered while it is open. Shows it above everything else on
 * the page, so no scrolling box or dialog cuts it off, and keeps it at its anchor: below it, or
 * above when there is more room there. With
 * `matchWidth`, the panel is at least as wide as the anchor. When it fits on neither side, it
 * gets lower and scrolls, or without `shrink` covers the anchor. `align: 'end'` lines up its right
 * edge with the anchor's instead of its left. It never goes off the screen sideways.
 */
export function anchored(anchor, { matchWidth = true, shrink = true, align = 'start' } = {}) {
    return (node) => {
        // Without popovers (jsdom), the attribute would only hide it.
        if ('showPopover' in node) {
            node.popover = 'manual';
            node.showPopover();
        }
        const wanted = node.offsetHeight;
        const place = () => {
            const box = anchor()?.getBoundingClientRect();
            if (!box)
                return;
            const page = document.documentElement;
            // Smaller than the page while a phone's keyboard is up.
            const bottom = window.visualViewport?.height ?? page.clientHeight;
            const below = bottom - box.bottom - GAP - MARGIN;
            const above = box.top - GAP - MARGIN;
            const under = below >= wanted || below >= above;
            const cover = !shrink && wanted > Math.max(below, above);
            const top = cover ? Math.max(MARGIN, bottom - MARGIN - wanted) : box.bottom + GAP;
            Object.assign(node.style, {
                position: 'fixed',
                inset: 'auto',
                top: under || cover ? `${top}px` : 'auto',
                // Held by its bottom edge, so it stays at the anchor when its content shrinks.
                bottom: under || cover ? 'auto' : `${page.clientHeight - box.top + GAP}px`,
                minWidth: matchWidth ? `${box.width}px` : '',
                maxWidth: `${page.clientWidth - 2 * MARGIN}px`,
                maxHeight: `${Math.max(0, cover ? bottom - top - MARGIN : under ? below : above)}px`
            });
            const rightmost = page.clientWidth - MARGIN - node.offsetWidth;
            const left = align === 'end' ? box.right - node.offsetWidth : box.left;
            node.style.left = `${Math.max(MARGIN, Math.min(left, rightmost))}px`;
        };
        place();
        // Captured, as scrolling inside a box doesn't bubble.
        window.addEventListener('scroll', place, { capture: true, passive: true });
        window.addEventListener('resize', place);
        window.visualViewport?.addEventListener('resize', place);
        return () => {
            window.removeEventListener('scroll', place, { capture: true });
            window.removeEventListener('resize', place);
            window.visualViewport?.removeEventListener('resize', place);
        };
    };
}
