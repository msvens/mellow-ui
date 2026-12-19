/**
 * For an element holding a button and the panel it opens. Calls `close` on Escape, on a click
 * outside the element and when focus moves out of it.
 */
export function dismiss(close) {
    return (element) => {
        const onClick = (event) => {
            if (!element.contains(event.target))
                close('outside');
        };
        const onKeydown = (event) => {
            if (event.key === 'Escape')
                close('escape');
        };
        const onFocusout = (event) => {
            // No target: a click on something that can't have focus, or the window lost it.
            if (event.relatedTarget && !element.contains(event.relatedTarget))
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
