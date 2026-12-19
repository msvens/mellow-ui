/**
 * Dates for the date picker, as `YYYY-MM-DD` text. Such text sorts and compares as dates do. The
 * arithmetic is in UTC, where every day is 24 hours long.
 */
/** `YYYY-MM-DD` or `YYYY-MM`, the latter as the first of the month. Undefined if it isn't a date. */
export declare function parseDate(text: string | null | undefined): string | undefined;
/** Today where the visitor is. */
export declare function today(): string;
export declare function addDays(date: string, days: number): string;
/** The same day in another month, or that month's last day if it is shorter. */
export declare function addMonths(date: string, months: number): string;
/** Days since Monday. */
export declare function weekday(date: string): number;
/** Six weeks from a Monday that cover the month. Always six, so the calendar keeps its height. */
export declare function monthDays(date: string): string[];
/** The twelve months of the date's year, each as its first day. */
export declare function yearMonths(date: string): string[];
export declare function clampDate(date: string, min: string | undefined, max: string | undefined): string;
/** Without the dot that some languages put after a short month, as in `okt.`. */
export declare function formatDate(date: string, locale: string, options: Intl.DateTimeFormatOptions): string;
