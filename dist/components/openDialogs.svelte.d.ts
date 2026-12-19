/**
 * The open dialogs, the one on top last. A modal dialog blocks everything outside it, so `Toaster`
 * moves into it.
 */
declare class OpenDialogs {
    #private;
    get top(): HTMLDialogElement | undefined;
    add(node: HTMLDialogElement): void;
    remove(node: HTMLDialogElement): void;
}
export declare const openDialogs: OpenDialogs;
export {};
