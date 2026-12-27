/** What the form fields share, so that they match. */
/** Small on phones, where an app can change it with `--ui-field-text-phone`. */
export const fieldText = 'text-field-phone leading-5 md:text-sm';
/** The outline's colour, from the theme. */
export const fieldBorder = 'border-(--ui-field-border)';
/** Padding above and below, from the theme. */
export const fieldPaddingY = (compact) => compact ? 'py-[calc(var(--ui-field-py)*0.75)]' : 'py-(--ui-field-py)';
/** A field's corners and line, from the theme. */
export const fieldShape = 'rounded-(--ui-radius-field) border-(length:--ui-border-width)';
export const focusOutline = 'focus-visible:outline-(length:--ui-focus-width) focus-visible:outline-offset-(--ui-focus-offset) focus-visible:outline-(--ui-focus-color)';
/**
 * Puts a field back to where it started when its form is reset, as the browser does with its own
 * fields. A hidden input can't: it keeps whatever the field last wrote into it. Attach it to the
 * field's button, which knows its form.
 */
export function resetWithForm(reset) {
    return (button) => {
        const form = button.form;
        if (!form)
            return;
        form.addEventListener('reset', reset);
        return () => form.removeEventListener('reset', reset);
    };
}
/** The label around a checkbox, a radio button or a toggle. */
export const choiceLabel = [
    'flex w-fit cursor-pointer items-center gap-2 select-none',
    'has-disabled:cursor-not-allowed has-disabled:opacity-50',
    fieldText
];
/**
 * The button that opens a list or a calendar. An app can give it a `--ui-dropdown-shadow`. Hover
 * shades it, as it does a button; a text field shows nothing on hover.
 */
export const dropdownButton = (error) => [
    'flex w-full cursor-pointer items-center gap-2 bg-(--ui-field-bg,var(--ui-surface)) pr-2 pl-(--ui-field-px) text-left [box-shadow:var(--ui-dropdown-shadow)] transition-colors',
    'hover:bg-surface-hover focus-visible:outline-1 focus-visible:-outline-offset-1',
    error
        ? 'border-danger-line focus-visible:outline-danger-line'
        : [
            fieldBorder,
            'focus-visible:border-(--ui-focus-color) focus-visible:outline-(--ui-focus-color)'
        ],
    'disabled:pointer-events-none disabled:opacity-50',
    fieldText,
    fieldShape
];
/** What a field's `hint` or `error` adds to it. The error takes the hint's place, as in TextField. */
export function fieldMessage(id, hint, error) {
    return {
        'aria-invalid': error ? true : undefined,
        'aria-describedby': error ? `${id}-error` : hint ? `${id}-hint` : undefined
    };
}
