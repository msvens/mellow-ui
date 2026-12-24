/** What the form fields share, so that they match. */
/** Small on phones, where an app can change it with `--ui-field-text-phone`. */
export const fieldText = 'text-field-phone leading-5 md:text-sm';
/** A little stronger than `line`, which is meant for quiet dividers. */
export const fieldBorder = 'border-[color-mix(in_oklab,var(--ui-line),var(--ui-fg)_15%)]';
export const focusOutline = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';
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
export const dropdownButton = [
    'flex w-full cursor-pointer items-center gap-2 rounded border bg-surface pr-2 pl-3 text-left [box-shadow:var(--ui-dropdown-shadow)] transition-colors',
    'hover:bg-surface-hover focus-visible:border-accent focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-accent',
    'disabled:pointer-events-none disabled:opacity-50',
    fieldText,
    fieldBorder
];
