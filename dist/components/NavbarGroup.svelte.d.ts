import { type NavDisplay, type NavGroup } from './navbar.js';
interface Props {
    group: NavGroup;
    currentPath: string;
    display: NavDisplay;
}
declare const NavbarGroup: import("svelte").Component<Props, {}, "">;
type NavbarGroup = ReturnType<typeof NavbarGroup>;
export default NavbarGroup;
