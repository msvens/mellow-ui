/**
 * For an element holding a button and the panel it opens. Calls `close` on Escape, on a click
 * outside the element and when focus moves out of it. `also` gives elements that count as inside,
 * such as what a panel is anchored to when that is elsewhere on the page.
 */
export function dismiss(close, { also } = {}) {
    return (element) => {
        const inside = (node) => element.contains(node) || !!also?.()?.contains(node);
        const onClick = (event) => {
            if (!inside(event.target))
                close('outside');
        };
        const onKeydown = (event) => {
            if (event.key === 'Escape')
                close('escape');
        };
        const onFocusout = (event) => {
            // No target: a click on something that can't have focus, or the window lost it.
            if (event.relatedTarget && !inside(event.relatedTarget))
                close('outside');
        };
        document.addEventListener('click', onClick);
        document.addEventListener('keydown', onKeydown);
        element.addEventListener('focusout', onFocusout);
        return () => {
            document.removeEventListener('click', onClick);
            document.removeEventListener('keydown', onKeydown);
            element.removeEventListener('focusout', onFocusout);
        };
    };
}
