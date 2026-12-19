import { type NavItem } from './navbar.js';
interface Props {
    items: NavItem[];
    currentPath: string;
    label: string;
    dense: boolean;
}
declare const NavbarMenu: import("svelte").Component<Props, {}, "">;
type NavbarMenu = ReturnType<typeof NavbarMenu>;
export default NavbarMenu;
