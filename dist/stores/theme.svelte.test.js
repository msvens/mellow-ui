import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createTheme } from './theme.svelte.js';
const isDark = () => document.documentElement.classList.contains('dark');
/** jsdom has no matchMedia. Returns a function that changes the OS setting. */
function stubOs(dark) {
    const query = Object.assign(new EventTarget(), { matches: dark });
    vi.stubGlobal('matchMedia', () => query);
    return (next) => {
        query.matches = next;
        query.dispatchEvent(new Event('change'));
    };
}
beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
});
afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});
describe('createTheme', () => {
    it.each(['light', 'dark'])('starts in a fixed %s default, ignoring the OS', (fixed) => {
        stubOs(fixed === 'light');
        const theme = createTheme({ default: fixed });
        theme.init();
        expect(theme.current).toBe(fixed);
        expect(isDark()).toBe(fixed === 'dark');
    });
    it('follows the OS by default, including later changes', () => {
        const setOs = stubOs(true);
        const theme = createTheme();
        theme.init();
        expect(theme.current).toBe('dark');
        expect(isDark()).toBe(true);
        setOs(false);
        expect(theme.current).toBe('light');
        expect(isDark()).toBe(false);
    });
    it('prefers the stored choice over the default and the OS', () => {
        localStorage.setItem('theme', 'light');
        const setOs = stubOs(true);
        const system = createTheme();
        system.init();
        setOs(true);
        expect(system.current).toBe('light');
        expect(isDark()).toBe(false);
        const dark = createTheme({ default: 'dark' });
        dark.init();
        expect(dark.current).toBe('light');
    });
    it('ignores an unknown stored value', () => {
        localStorage.setItem('theme', 'purple');
        const theme = createTheme({ default: 'dark' });
        theme.init();
        expect(theme.current).toBe('dark');
    });
    it('toggles, applies and remembers the choice', () => {
        const theme = createTheme({ default: 'dark' });
        theme.init();
        theme.toggle();
        expect(theme.current).toBe('light');
        expect(isDark()).toBe(false);
        expect(localStorage.getItem('theme')).toBe('light');
        theme.set('dark');
        expect(isDark()).toBe(true);
        expect(localStorage.getItem('theme')).toBe('dark');
    });
    it('stops following the OS after cleanup', () => {
        const setOs = stubOs(false);
        const theme = createTheme();
        theme.init()();
        setOs(true);
        expect(theme.current).toBe('light');
        expect(isDark()).toBe(false);
    });
    it('still works when storage is unavailable', () => {
        vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
            throw new Error('denied');
        });
        vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
            throw new Error('denied');
        });
        const theme = createTheme({ default: 'light' });
        theme.init();
        theme.toggle();
        expect(theme.current).toBe('dark');
        expect(isDark()).toBe(true);
    });
});
