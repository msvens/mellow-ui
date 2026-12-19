export const isGroup = (item) => 'items' in item;
export const itemKey = (item) => (isGroup(item) ? item.label : item.href);
/**
 * `aria-current` for a link: `page` on the page itself, `true` on a page below it. `/` only
 * matches itself, or it would always be current.
 */
export function currentFor(currentPath, href) {
    if (currentPath === href)
        return 'page';
    return href !== '/' && currentPath.startsWith(`${href}/`) ? 'true' : undefined;
}
