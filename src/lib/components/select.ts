export interface SelectOption<T> {
	/** What `value` becomes when it is chosen. */
	value: T;
	/** Its text, also shown on the field once chosen. */
	label: string;
	/** A second, smaller line. */
	subtitle?: string;
	/** Heading to show it under. Options with the same group must follow each other. */
	group?: string;
	/** It can't be chosen. */
	disabled?: boolean;
	/** Shown on hover, e.g. the whole of a label that gets cut off. */
	title?: string;
}

export interface SelectLabels {
	/** Placeholder and accessible name of the search field. */
	search: string;
	/** Shown when the search matches nothing. */
	noResults: string;
	/** Shown below the list while searching. */
	count: (shown: number, total: number) => string;
}

export interface OptionRun<T> {
	group?: string;
	/** With their place in the whole list, which the keyboard goes by. */
	options: { option: SelectOption<T>; index: number }[];
}

/** Splits the options at each change of group, so that a heading is shown once. */
export function groupOptions<T>(options: readonly SelectOption<T>[]): OptionRun<T>[] {
	const runs: OptionRun<T>[] = [];
	options.forEach((option, index) => {
		const last = runs.at(-1);
		if (last && last.group === option.group) last.options.push({ option, index });
		else runs.push({ group: option.group, options: [{ option, index }] });
	});
	return runs;
}

/** Options with the text in their label or subtitle, whatever the case. */
export function searchOptions<T>(
	options: readonly SelectOption<T>[],
	text: string
): readonly SelectOption<T>[] {
	const wanted = text.trim().toLowerCase();
	if (!wanted) return options;
	return options.filter((o) =>
		[o.label, o.subtitle].some((part) => part?.toLowerCase().includes(wanted))
	);
}

/** The first option that can be chosen, from `start` and on in steps of `step`. -1 if none. */
export function findEnabled<T>(
	options: readonly SelectOption<T>[],
	start: number,
	step: 1 | -1
): number {
	for (let i = start; i >= 0 && i < options.length; i += step) if (!options[i].disabled) return i;
	return -1;
}

/** Where typing `text` on a closed or plain list goes: the next label that starts with it. */
export function findByTyping<T>(
	options: readonly SelectOption<T>[],
	text: string,
	from: number
): number {
	// One letter again and again goes through the options that start with it.
	const letter = [...text].every((c) => c === text[0]);
	const wanted = (letter ? text[0] : text).toLowerCase();
	const start = letter ? from + 1 : Math.max(0, from);
	for (let i = 0; i < options.length; i++) {
		const index = (start + i) % options.length;
		const option = options[index];
		if (!option.disabled && option.label.toLowerCase().startsWith(wanted)) return index;
	}
	return -1;
}
