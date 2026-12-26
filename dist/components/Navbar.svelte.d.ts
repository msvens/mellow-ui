import type { Snippet } from 'svelte';
import type { ClassValue } from 'svelte/elements';
import type { NavDisplay, NavItem } from './navbar.js';
export interface NavbarProps {
    /** Where the brand links to. */
    href?: string;
    /** The app's name or logo, at the start of the bar. */
    brand: Snippet;
    /** The brand's accessible name, when its content reads badly: a logo, or stacked lines. */
    brandLabel?: string;
    /** The path of the page being shown, e.g. `page.url.pathname`. */
    currentPath: string;
    /** In the middle of the bar. */
    items?: NavItem[];
    /** On the right, between `leadingActions` and `actions`. */
    endItems?: NavItem[];
    /** Buttons at the far right, on phones too. */
    actions?: Snippet;
    /** Buttons before `endItems`, on phones too: there they sit just before `actions`. */
    leadingActions?: Snippet;
    /** How links look in the bar. An item without an icon always shows its label. */
    display?: NavDisplay;
    /** A lower bar. */
    dense?: boolean;
    /**
     * `sticky` scrolls with the page, so it moves when the page bounces at the top or bottom, as on
     * macOS and iOS. `fixed` is pinned to the window and stays put; the bar then keeps its own space
     * free below it, so the page needs no spacer.
     */
    position?: 'sticky' | 'fixed';
    /**
     * The page shows faintly through the bar as it scrolls under it. `--ui-navbar-opacity` and
     * `--ui-navbar-blur` in the theme say how much.
     */
    translucent?: boolean;
    /** Names the bar for screen readers, e.g. "Main". Useful when a page has more than one `<nav>`. */
    'aria-label'?: string;
    /** For the bar itself. Its colours and padding give way to these. */
    class?: ClassValue;
    /**
     * For the row inside the bar, to line it up with the page's column while the bar's background
     * and line stay full width: the column's own width and padding, e.g. `max-w-4xl px-6`. The bar
     * then has no padding of its own at the sides.
     */
    contentClass?: ClassValue;
    /** Accessible name of the phone menu's button. */
    menuLabel?: string;
}
declare const Navbar: import("svelte").Component<NavbarProps, {}, "">;
type Navbar = ReturnType<typeof Navbar>;
export default Navbar;
