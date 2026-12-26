export const isGroup = (item) => 'items' in item;
export const itemKey = (item) => (isGroup(item) ? item.label : item.href);
/** What every link in the bar, its dropdowns and its menu gets: where it goes, and how. */
export function linkAttributes(item, currentPath) {
    return item.external
        ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' }
        : { href: item.href, 'aria-current': currentFor(currentPath, item.href) };
}
/**
 * `aria-current` for a link: `page` on the page itself, `true` on a page below it. `/` only
 * matches itself, or it would always be current.
 */
export function currentFor(currentPath, href) {
    if (currentPath === href)
        return 'page';
    return href !== '/' && currentPath.startsWith(`${href}/`) ? 'true' : undefined;
}
