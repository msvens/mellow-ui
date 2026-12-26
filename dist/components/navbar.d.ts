import type { IconSource } from 'svelte-hero-icons';
export interface NavLink {
    /** Where it goes. */
    href: string;
    /** Its text, and its accessible name where only the icon shows. */
    label: string;
    /** Shown with the label or instead of it, as `display` says. */
    icon?: IconSource;
    /** On phones, stays in the bar instead of moving to the menu. */
    pinned?: boolean;
    /** Another site, e.g. GitHub: opens in a new tab, and is never the current page. */
    external?: boolean;
}
/** A dropdown in the bar. On phones its links are listed in the menu under `label`. */
export interface NavGroup {
    /** On its button, and above its links in the phone menu. */
    label: string;
    /** As on a link. */
    icon?: IconSource;
    /** The links in the dropdown. */
    items: NavLink[];
}
export type NavItem = NavLink | NavGroup;
export type NavDisplay = 'text' | 'icon' | 'both';
export declare const isGroup: (item: NavItem) => item is NavGroup;
export declare const itemKey: (item: NavItem) => string;
/** What every link in the bar, its dropdowns and its menu gets: where it goes, and how. */
export declare function linkAttributes(item: NavLink, currentPath: string): {
    href: string;
    target: string;
    rel: string;
    'aria-current'?: undefined;
} | {
    href: string;
    'aria-current': "page" | "true" | undefined;
    target?: undefined;
    rel?: undefined;
};
/**
 * `aria-current` for a link: `page` on the page itself, `true` on a page below it. `/` only
 * matches itself, or it would always be current.
 */
export declare function currentFor(currentPath: string, href: string): 'page' | 'true' | undefined;
