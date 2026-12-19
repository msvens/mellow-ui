import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
export type ButtonVariant = 'text' | 'outlined' | 'contained';
export type ButtonColor = 'default' | 'primary' | 'warning' | 'error';
interface OwnProps {
    children: Snippet;
    variant?: ButtonVariant;
    color?: ButtonColor;
    fullWidth?: boolean;
    /** Smaller padding and text, for rows of controls. */
    compact?: boolean;
    class?: string;
}
/** With `href` it is a link that looks like a button. Other attributes go to the element. */
export type ButtonProps = OwnProps & ((Omit<HTMLButtonAttributes, keyof OwnProps> & {
    href?: undefined;
}) | (Omit<HTMLAnchorAttributes, keyof OwnProps> & {
    href: string;
}));
declare const Button: import("svelte").Component<ButtonProps, {}, "">;
type Button = ReturnType<typeof Button>;
export default Button;
