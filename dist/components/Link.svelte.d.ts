import type { Snippet } from 'svelte';
import type { ClassValue, HTMLAnchorAttributes } from 'svelte/elements';
export type LinkColor = 'link' | 'fg' | 'muted';
export type LinkUnderline = 'always' | 'hover' | 'never';
export interface LinkProps extends Omit<HTMLAnchorAttributes, 'children' | 'class' | 'href'> {
    href: string;
    children: Snippet;
    color?: LinkColor;
    underline?: LinkUnderline;
    class?: ClassValue;
}
declare const Link: import("svelte").Component<LinkProps, {}, "">;
type Link = ReturnType<typeof Link>;
export default Link;
