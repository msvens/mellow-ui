export interface FooterLink {
    /** Where it goes. */
    href: string;
    /** Its text. */
    label: string;
}
export interface FooterProps {
    /** In this order. */
    links: FooterLink[];
    /** Less space and smaller text. */
    dense?: boolean;
    /** Accessible name of the links as a group. */
    label?: string;
    /** For the footer. */
    class?: string;
}
declare const Footer: import("svelte").Component<FooterProps, {}, "">;
type Footer = ReturnType<typeof Footer>;
export default Footer;
