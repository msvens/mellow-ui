/** What the form fields share, so that they match. */
/** Small on phones, where an app can change it with `--ui-field-text-phone`. */
export declare const fieldText = "text-field-phone leading-5 md:text-sm";
/** The outline's colour, from the theme. */
export declare const fieldBorder = "border-(--ui-field-border)";
/** Padding above and below, from the theme. */
export declare const fieldPaddingY: (compact: boolean) => "py-[calc(var(--ui-field-py)*0.75)]" | "py-(--ui-field-py)";
/** A field's corners and line, from the theme. */
export declare const fieldShape = "rounded-(--ui-radius-field) border-(length:--ui-border-width)";
export declare const focusOutline = "focus-visible:outline-(length:--ui-focus-width) focus-visible:outline-offset-(--ui-focus-offset) focus-visible:outline-(--ui-focus-color)";
/**
 * Puts a field back to where it started when its form is reset, as the browser does with its own
 * fields. A hidden input can't: it keeps whatever the field last wrote into it. Attach it to the
 * field's button, which knows its form.
 */
export declare function resetWithForm(reset: () => void): (button: HTMLButtonElement) => (() => void) | undefined;
/** The label around a checkbox, a radio button or a toggle. */
export declare const choiceLabel: string[];
/**
 * The button that opens a list or a calendar. An app can give it a `--ui-dropdown-shadow`. Hover
 * shades it, as it does a button; a text field shows nothing on hover.
 */
export declare const dropdownButton: (error?: string) => (string | string[])[];
/** What a field's `hint` or `error` adds to it. The error takes the hint's place, as in TextField. */
export declare function fieldMessage(id: string, hint?: string, error?: string): {
    readonly 'aria-invalid': true | undefined;
    readonly 'aria-describedby': string | undefined;
};
