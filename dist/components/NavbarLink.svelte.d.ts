import { type NavDisplay, type NavLink } from './navbar.js';
interface Props {
    item: NavLink;
    currentPath: string;
    display: NavDisplay;
    dense: boolean;
}
declare const NavbarLink: import("svelte").Component<Props, {}, "">;
type NavbarLink = ReturnType<typeof NavbarLink>;
export default NavbarLink;
