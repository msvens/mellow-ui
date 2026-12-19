// The pre-paint script in each app's `app.html` reads the same key.
const KEY = 'theme';
// localStorage can throw (storage disabled, sandboxed iframes); the choice then isn't remembered.
function readStored() {
    try {
        const value = localStorage.getItem(KEY);
        return value === 'light' || value === 'dark' ? value : null;
    }
    catch {
        return null;
    }
}
function store(value) {
    try {
        localStorage.setItem(KEY, value);
    }
    catch {
        // Not persisted; the choice still applies for this page view.
    }
}
/**
 * Light/dark theme, applied as `.dark` on `<html>`. Create it once per app, in a module, and use
 * the same default in the app's pre-paint script (README.md), or the page flashes on load.
 */
export function createTheme(options = {}) {
    const fallback = options.default ?? 'system';
    let chosen = $state(null);
    let osDark = $state(false);
    function current() {
        if (chosen)
            return chosen;
        if (fallback === 'system')
            return osDark ? 'dark' : 'light';
        return fallback;
    }
    function apply() {
        document.documentElement.classList.toggle('dark', current() === 'dark');
    }
    function set(next) {
        chosen = next;
        store(next);
        apply();
    }
    return {
        get current() {
            return current();
        },
        set,
        toggle() {
            set(current() === 'dark' ? 'light' : 'dark');
        },
        init() {
            chosen = readStored();
            if (fallback !== 'system') {
                apply();
                return () => { };
            }
            const query = window.matchMedia('(prefers-color-scheme: dark)');
            const follow = () => {
                osDark = query.matches;
                apply();
            };
            follow();
            query.addEventListener('change', follow);
            return () => query.removeEventListener('change', follow);
        }
    };
}
