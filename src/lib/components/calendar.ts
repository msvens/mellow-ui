/**
 * Dates for the date picker, as `YYYY-MM-DD` text. Such text sorts and compares as dates do. The
 * arithmetic is in UTC, where every day is 24 hours long.
 */

const DAY = 24 * 60 * 60 * 1000;

const toText = (date: Date) => date.toISOString().slice(0, 10);

/** `YYYY-MM-DD` or `YYYY-MM`, the latter as the first of the month. Undefined if it isn't a date. */
export function parseDate(text: string | null | undefined): string | undefined {
	const match = /^(\d{4}-\d{2})(-\d{2})?$/.exec(text ?? '');
	if (!match) return undefined;
	const date = match[1] + (match[2] ?? '-01');
	const parsed = new Date(date);
	// `2026-02-30` would otherwise become a day in March.
	return Number.isNaN(parsed.getTime()) || toText(parsed) !== date ? undefined : date;
}

/** Today where the visitor is. */
export function today(): string {
	const now = new Date();
	return toText(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())));
}

export function addDays(date: string, days: number): string {
	return toText(new Date(Date.parse(date) + days * DAY));
}

/** The same day in another month, or that month's last day if it is shorter. */
export function addMonths(date: string, months: number): string {
	const [year, month, day] = date.split('-').map(Number);
	const last = new Date(Date.UTC(year, month + months, 0)).getUTCDate();
	return toText(new Date(Date.UTC(year, month - 1 + months, Math.min(day, last))));
}

/** Days since Monday. */
export function weekday(date: string): number {
	return (new Date(date).getUTCDay() + 6) % 7;
}

/** Six weeks from a Monday that cover the month. Always six, so the calendar keeps its height. */
export function monthDays(date: string): string[] {
	const first = `${date.slice(0, 7)}-01`;
	const start = addDays(first, -weekday(first));
	return Array.from({ length: 42 }, (_, i) => addDays(start, i));
}

/** The twelve months of the date's year, each as its first day. */
export function yearMonths(date: string): string[] {
	return Array.from(
		{ length: 12 },
		(_, i) => `${date.slice(0, 4)}-${String(i + 1).padStart(2, '0')}-01`
	);
}

export function clampDate(date: string, min: string | undefined, max: string | undefined): string {
	if (min && date < min) return min;
	if (max && date > max) return max;
	return date;
}

/** Without the dot that some languages put after a short month, as in `okt.`. */
export function formatDate(
	date: string,
	locale: string,
	options: Intl.DateTimeFormatOptions
): string {
	return new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' })
		.formatToParts(new Date(date))
		.map((part) => (part.type === 'month' ? part.value.replace(/\.$/, '') : part.value))
		.join('');
}
