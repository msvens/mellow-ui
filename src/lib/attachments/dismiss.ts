import type { Attachment } from 'svelte/attachments';

/**
 * For an element holding a button and the panel it opens. Calls `close` on Escape, on a click
 * outside the element and when focus moves out of it.
 */
export function dismiss(close: (reason: 'escape' | 'outside') => void): Attachment<HTMLElement> {
	return (element) => {
		const onClick = (event: MouseEvent) => {
			if (!element.contains(event.target as Node)) close('outside');
		};
		const onKeydown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') close('escape');
		};
		const onFocusout = (event: FocusEvent) => {
			// No target: a click on something that can't have focus, or the window lost it.
			if (event.relatedTarget && !element.contains(event.relatedTarget as Node)) close('outside');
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
