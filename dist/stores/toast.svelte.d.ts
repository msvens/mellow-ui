export type ToastSeverity = 'success' | 'error' | 'warning' | 'info';
export interface ToastItem {
    id: number;
    message: string;
    severity: ToastSeverity;
    /** Milliseconds. 0 stays until closed. */
    duration: number;
}
export interface ToastOptions {
    /** Milliseconds until it closes by itself. 0 stays until closed. */
    duration?: number;
}
declare class Toasts {
    #private;
    items: ToastItem[];
    success: (message: string, options?: ToastOptions) => number;
    error: (message: string, options?: ToastOptions) => number;
    warning: (message: string, options?: ToastOptions) => number;
    info: (message: string, options?: ToastOptions) => number;
    /** Closes one, by the id it was given, or all of them. */
    dismiss: (id?: number) => void;
}
/** Short messages in the corner, shown by `Toaster`. Call it from anywhere in the browser. */
export declare const toast: Toasts;
export {};
