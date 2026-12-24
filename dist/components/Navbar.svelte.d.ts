import type { Snippet } from 'svelte';
import type { ClassValue } from 'svelte/elements';
import type { NavDisplay, NavItem } from './navbar.js';
export interface NavbarProps {
    /** Where the brand links to. */
    href?: string;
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
    /** Names the bar for screen readers, e.g. "Main". Useful when a page has more than one `<nav>`. */
    'aria-label'?: string;
    /** For the bar itself. Its colours and padding give way to these. */
    class?: ClassValue;
    /** Accessible name of the phone menu's button. */
    menuLabel?: string;
}
declare const Navbar: import("svelte").Component<NavbarProps, {}, "">;
type Navbar = ReturnType<typeof Navbar>;
export default Navbar;
