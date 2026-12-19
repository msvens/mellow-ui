export interface ToasterProps {
    /** Accessible name of the close buttons. */
    closeLabel?: string;
    /** To put it elsewhere, e.g. `top-auto bottom-6`. */
    class?: string;
}
declare const Toaster: import("svelte").Component<ToasterProps, {}, "">;
type Toaster = ReturnType<typeof Toaster>;
export default Toaster;
