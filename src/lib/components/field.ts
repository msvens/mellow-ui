/** What the form fields share, so that they match. */

/** Small on phones, where an app can change it with `--ui-field-text-phone`. */
export const fieldText = 'text-field-phone leading-5 md:text-sm';

/** A little stronger than `line`, which is meant for quiet dividers. */
export const fieldBorder = 'border-[color-mix(in_oklab,var(--ui-line),var(--ui-fg)_15%)]';

export const focusOutline =
	'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

/** The label around a checkbox, a radio button or a toggle. */
export const choiceLabel = [
	'flex w-fit cursor-pointer items-center gap-2 select-none',
	'has-disabled:cursor-not-allowed has-disabled:opacity-50',
	fieldText
];
