export interface FooterLink {
    href: string;
    label: string;
}
export interface FooterProps {
    links: FooterLink[];
    /** Less space and smaller text. */
    dense?: boolean;
    /** Accessible name of the links as a group. */
    label?: string;
    class?: string;
}
declare const Footer: import("svelte").Component<FooterProps, {}, "">;
type Footer = ReturnType<typeof Footer>;
export default Footer;
