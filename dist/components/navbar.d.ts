import type { IconSource } from 'svelte-hero-icons';
export interface NavLink {
    href: string;
    label: string;
    icon?: IconSource;
    /** On phones, stays in the bar instead of moving to the menu. */
    pinned?: boolean;
}
/** A dropdown in the bar. On phones its links are listed in the menu under `label`. */
export interface NavGroup {
    label: string;
    icon?: IconSource;
    items: NavLink[];
}
export type NavItem = NavLink | NavGroup;
export type NavDisplay = 'text' | 'icon' | 'both';
export declare const isGroup: (item: NavItem) => item is NavGroup;
export declare const itemKey: (item: NavItem) => string;
/**
 * `aria-current` for a link: `page` on the page itself, `true` on a page below it. `/` only
 * matches itself, or it would always be current.
 */
export declare function currentFor(currentPath: string, href: string): 'page' | 'true' | undefined;
