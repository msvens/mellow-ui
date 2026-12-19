import { expect, it } from 'vitest';
import { formatDuration } from './photo.js';
it.each([
    [0, '0:00'],
    [65.9, '1:05'],
    [3725, '1:02:05']
])('formats %d seconds as %s', (seconds, expected) => {
    expect(formatDuration(seconds)).toBe(expected);
});
