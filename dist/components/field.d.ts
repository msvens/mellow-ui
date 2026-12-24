/** What the form fields share, so that they match. */
/** Small on phones, where an app can change it with `--ui-field-text-phone`. */
export declare const fieldText = "text-field-phone leading-5 md:text-sm";
/** A little stronger than `line`, which is meant for quiet dividers. */
export declare const fieldBorder = "border-[color-mix(in_oklab,var(--ui-line),var(--ui-fg)_15%)]";
export declare const focusOutline = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
/** The label around a checkbox, a radio button or a toggle. */
export declare const choiceLabel: string[];
/**
 * The button that opens a list or a calendar. An app can give it a `--ui-dropdown-shadow`. Hover
 * shades it, as it does a button; a text field shows nothing on hover.
 */
export declare const dropdownButton: string[];
