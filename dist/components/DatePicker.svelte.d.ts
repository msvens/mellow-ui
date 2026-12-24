import type { HTMLButtonAttributes } from 'svelte/elements';
export interface DatePickerLabels {
    previousMonth: string;
    nextMonth: string;
    previousYear: string;
    nextYear: string;
    clear: string;
}
interface OwnProps {
    /** `YYYY-MM-DD`, or `YYYY-MM` with `mode="month"`. Empty when nothing is chosen. */
    value?: string;
    /** Called when the visitor chooses a date, with the new value. */
    onchange?: (value: string) => void;
    mode?: 'date' | 'month';
    /** The first and last date that can be chosen, written as `value` is. */
    min?: string;
    max?: string;
    /** Offers a button that empties the field. */
    clearable?: boolean;
    /** Language of the dates, e.g. `sv`. */
    locale?: string;
    label?: string;
    placeholder?: string;
    /** Any left out keep their English default. */
    labels?: Partial<DatePickerLabels>;
    /** Name in a form. */
    name?: string;
    /** Less padding, for rows of controls. */
    compact?: boolean;
    disabled?: boolean;
    /** For the whole field, label included. It fills its container unless this says otherwise. */
    class?: string;
}
/** Other attributes go to the button. Without a `label`, give an `aria-label`. */
export type DatePickerProps = OwnProps & Omit<HTMLButtonAttributes, keyof OwnProps | 'children' | 'type'>;
declare const DatePicker: import("svelte").Component<DatePickerProps, {}, "value">;
type DatePicker = ReturnType<typeof DatePicker>;
export default DatePicker;
