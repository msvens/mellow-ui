/** Splits the options at each change of group, so that a heading is shown once. */
export function groupOptions(options) {
    const runs = [];
    options.forEach((option, index) => {
        const last = runs.at(-1);
        if (last && last.group === option.group)
            last.options.push({ option, index });
        else
            runs.push({ group: option.group, options: [{ option, index }] });
    });
    return runs;
}
/** Options with the text in their label or subtitle, whatever the case. */
export function searchOptions(options, text) {
    const wanted = text.trim().toLowerCase();
    if (!wanted)
        return options;
    return options.filter((o) => [o.label, o.subtitle].some((part) => part?.toLowerCase().includes(wanted)));
}
/** The first option that can be chosen, from `start` and on in steps of `step`. -1 if none. */
export function findEnabled(options, start, step) {
    for (let i = start; i >= 0 && i < options.length; i += step)
        if (!options[i].disabled)
            return i;
    return -1;
}
/** Where typing `text` on a closed or plain list goes: the next label that starts with it. */
export function findByTyping(options, text, from) {
    // One letter again and again goes through the options that start with it.
    const letter = [...text].every((c) => c === text[0]);
    const wanted = (letter ? text[0] : text).toLowerCase();
    const start = letter ? from + 1 : Math.max(0, from);
    for (let i = 0; i < options.length; i++) {
        const index = (start + i) % options.length;
        const option = options[index];
        if (!option.disabled && option.label.toLowerCase().startsWith(wanted))
            return index;
    }
    return -1;
}
