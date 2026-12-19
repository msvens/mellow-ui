import { type TablePageLabels } from './table.js';
interface Props {
    page: number;
    pages: number;
    labels: TablePageLabels;
    onchange: (page: number) => void;
}
declare const Pagination: import("svelte").Component<Props, {}, "">;
type Pagination = ReturnType<typeof Pagination>;
export default Pagination;
