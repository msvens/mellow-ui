import type { ToastItem } from '../stores/toast.svelte.js';
interface Props {
    item: ToastItem;
    paused: boolean;
    closeLabel: string;
    onclose: () => void;
}
declare const Toast: import("svelte").Component<Props, {}, "">;
type Toast = ReturnType<typeof Toast>;
export default Toast;
