export type Theme = 'light' | 'dark';
export interface ThemeOptions {
    /** What to use until the visitor chooses: a fixed theme, or `'system'` to follow the OS. */
    default?: Theme | 'system';
}
export interface ThemeStore {
    /** The theme to apply right now. */
    readonly current: Theme;
    /** Apply a theme and remember it as the visitor's choice. */
    set(next: Theme): void;
    /** Switch to the other theme and remember it. */
    toggle(): void;
    /**
     * Read the stored choice and the OS setting, and apply the result. Call once, from `onMount` in
     * the root layout, and return its cleanup: `onMount(() => theme.init())`.
     */
    init(): () => void;
}
/**
 * Light/dark theme, applied as `.dark` on `<html>`. Create it once per app, in a module, and use
 * the same default in the app's pre-paint script (README.md), or the page flashes on load.
 */
export declare function createTheme(options?: ThemeOptions): ThemeStore;
