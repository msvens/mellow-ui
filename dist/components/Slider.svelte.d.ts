import type { HTMLInputAttributes } from 'svelte/elements';
/**
 * Other attributes go to the input, `oninput` and `onchange` among them. Without a `label`, give
 * an `aria-label`.
 */
export interface SliderProps extends Omit<HTMLInputAttributes, 'type' | 'class' | 'value' | 'min' | 'max' | 'step' | 'children'> {
    /** Bind it. It changes while the visitor drags, as `oninput` is called. */
    value?: number;
    /** The lowest value. */
    min?: number;
    /** The highest value. */
    max?: number;
    /** What a value is a multiple of, from `min`. The arrow keys move this far. */
    step?: number;
    /** Above the slider, and its accessible name. */
    label?: string;
    /** Help below the slider, read out with it. */
    hint?: string;
    /**
     * Text for a value, e.g. `40%` or `Off`. Shown beside the slider and read out in place of the
     * number. `String` shows the number itself.
     */
    valueText?: (value: number) => string;
    /** Under the start of the track, e.g. "Peak". */
    startLabel?: string;
    /** Under the end of the track, e.g. "Longevity". */
    endLabel?: string;
    /** Faded, for a setting that is switched off, but it can still be moved. */
    inactive?: boolean;
    /** For the whole, label included. It fills its container unless this says otherwise. */
    class?: string;
}
declare const Slider: import("svelte").Component<SliderProps, {}, "value">;
type Slider = ReturnType<typeof Slider>;
export default Slider;
