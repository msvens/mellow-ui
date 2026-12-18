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

// The pre-paint script in each app's `app.html` reads the same key.
const KEY = 'theme';

// localStorage can throw (storage disabled, sandboxed iframes); the choice then isn't remembered.
function readStored(): Theme | null {
	try {
		const value = localStorage.getItem(KEY);
		return value === 'light' || value === 'dark' ? value : null;
	} catch {
		return null;
	}
}

function store(value: Theme): void {
	try {
		localStorage.setItem(KEY, value);
	} catch {
		// Not persisted; the choice still applies for this page view.
	}
}

/**
 * Light/dark theme, applied as `.dark` on `<html>`. Create it once per app, in a module, and use
 * the same default in the app's pre-paint script (README.md), or the page flashes on load.
 */
export function createTheme(options: ThemeOptions = {}): ThemeStore {
	const fallback = options.default ?? 'system';
	let chosen = $state<Theme | null>(null);
	let osDark = $state(false);

	function current(): Theme {
		if (chosen) return chosen;
		if (fallback === 'system') return osDark ? 'dark' : 'light';
		return fallback;
	}

	function apply(): void {
		document.documentElement.classList.toggle('dark', current() === 'dark');
	}

	function set(next: Theme): void {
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
				return () => {};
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
