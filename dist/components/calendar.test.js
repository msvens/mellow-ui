import { describe, expect, it } from 'vitest';
import { addDays, addMonths, clampDate, formatDate, monthDays, parseDate, weekday } from './calendar.js';
it('reads dates and months, and nothing else', () => {
    expect(parseDate('2026-12-19')).toBe('2026-12-19');
    expect(parseDate('2026-12')).toBe('2026-12-01');
    for (const text of ['', undefined, null, '2026-02-30', '2026-13', '19/12/2026']) {
        expect(parseDate(text)).toBeUndefined();
    }
});
it('moves over the ends of months and years, and over clock changes', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2026-03-28', 2)).toBe('2026-03-30');
    expect(addDays('2026-10-24', 2)).toBe('2026-10-26');
    expect(addMonths('2026-01-31', 1)).toBe('2026-02-28');
    expect(addMonths('2028-01-31', 1)).toBe('2028-02-29');
    expect(addMonths('2026-01-15', -1)).toBe('2025-12-15');
    expect(addMonths('2026-05-31', 12)).toBe('2027-05-31');
});
describe('monthDays', () => {
    it.each(['2026-02-10', '2026-06-01', '2026-08-31'])('covers the month of %s in weeks', (date) => {
        const days = monthDays(date);
        expect(days).toHaveLength(42);
        expect(weekday(days[0])).toBe(0);
        expect(days.slice(0, 7)).toContain(`${date.slice(0, 7)}-01`);
        expect(new Set(days).size).toBe(42);
    });
});
it('keeps a date within its limits', () => {
    expect(clampDate('2026-05-05', '2026-06-01', undefined)).toBe('2026-06-01');
    expect(clampDate('2026-05-05', undefined, '2026-04-01')).toBe('2026-04-01');
    expect(clampDate('2026-05-05', undefined, undefined)).toBe('2026-05-05');
});
it('writes short months without a dot', () => {
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    expect(formatDate('2026-10-04', 'sv', options)).toBe('4 okt 2026');
});
