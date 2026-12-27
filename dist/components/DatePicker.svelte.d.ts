import type { HTMLButtonAttributes } from 'svelte/elements';
export interface DatePickerLabels {
    /** Accessible name of the button to the previous month. */
    previousMonth: string;
    /** Of the button to the next month. */
    nextMonth: string;
    /** Of the button to the previous year. */
    previousYear: string;
    /** Of the button to the next year. */
    nextYear: string;
    /** The button that empties the field, with `clearable`. */
    clear: string;
}
interface OwnProps {
    /** `YYYY-MM-DD`, or `YYYY-MM` with `mode="month"`. Empty when nothing is chosen. */
    value?: string;
    /** Called when the visitor chooses a date, with the new value. */
    onchange?: (value: string) => void;
    /** `month` chooses a month, with no day. */
    mode?: 'date' | 'month';
    /** The first date that can be chosen, written as `value` is. */
    min?: string;
    /** The last date that can be chosen, written as `value` is. */
    max?: string;
    /** Offers a button that empties the field. */
    clearable?: boolean;
    /** Language of the dates, e.g. `sv`. */
    locale?: string;
    /** Above the field, and its accessible name. */
    label?: string;
    /** Shown when nothing is chosen. */
    placeholder?: string;
    /** Help below the field. An error takes its place. */
    hint?: string;
    /** Says what is wrong, and marks the field as invalid. */
    error?: string;
    /** Any left out keep their English default. */
    labels?: Partial<DatePickerLabels>;
    /** Name in a form. */
    name?: string;
    /** Less padding, for rows of controls. */
    compact?: boolean;
    /** The field can't be used. */
    disabled?: boolean;
    /** For the whole field, label included. It fills its container unless this says otherwise. */
    class?: string;
}
/** Other attributes go to the button. Without a `label`, give an `aria-label`. */
export type DatePickerProps = OwnProps & Omit<HTMLButtonAttributes, keyof OwnProps | 'children' | 'type'>;
declare const DatePicker: import("svelte").Component<DatePickerProps, {}, "value">;
type DatePicker = ReturnType<typeof DatePicker>;
export default DatePicker;
