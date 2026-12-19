import { describe, expect, it } from 'vitest';
import { findByTyping, findEnabled, groupOptions, searchOptions } from './select.js';
const options = ['Alva', 'Bo', 'Berit', 'Åsa'].map((label, value) => ({ value, label }));
it('shows a heading once for options that follow each other', () => {
    const runs = groupOptions([
        { value: 1, label: 'All' },
        { value: 2, label: 'A', group: 'North' },
        { value: 3, label: 'B', group: 'North' },
        { value: 4, label: 'C', group: 'South' }
    ]);
    expect(runs.map((r) => [r.group, r.options.map((o) => o.index)])).toEqual([
        [undefined, [0]],
        ['North', [1, 2]],
        ['South', [3]]
    ]);
});
it('searches labels and subtitles', () => {
    const list = [...options, { value: 9, label: 'Club', subtitle: 'Berlin' }];
    expect(searchOptions(list, ' BER ').map((o) => o.label)).toEqual(['Berit', 'Club']);
    expect(searchOptions(list, 'å').map((o) => o.label)).toEqual(['Åsa']);
    expect(searchOptions(list, ' ')).toBe(list);
});
it('skips disabled options', () => {
    const list = [{ ...options[0], disabled: true }, options[1], { ...options[2], disabled: true }];
    expect(findEnabled(list, 0, 1)).toBe(1);
    expect(findEnabled(list, 2, -1)).toBe(1);
    expect(findEnabled(list, 2, 1)).toBe(-1);
});
describe('findByTyping', () => {
    it('goes through the options for a repeated letter', () => {
        expect(findByTyping(options, 'b', -1)).toBe(1);
        expect(findByTyping(options, 'bb', 1)).toBe(2);
        expect(findByTyping(options, 'bbb', 2)).toBe(1);
    });
    it('narrows down for a word, staying put when it still fits', () => {
        expect(findByTyping(options, 'be', 1)).toBe(2);
        expect(findByTyping(options, 'ber', 2)).toBe(2);
        expect(findByTyping(options, 'x', 0)).toBe(-1);
    });
});
