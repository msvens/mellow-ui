import { flushSync } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import { toast } from './toast.svelte.js';
afterEach(() => toast.dismiss());
describe('toast', () => {
    // As after a SvelteKit form action, where a toast follows `page.form`.
    it('shows one toast when called in an effect', () => {
        const stop = $effect.root(() => {
            $effect(() => {
                toast.success('Saved');
            });
        });
        flushSync();
        expect(toast.items.map((item) => item.message)).toEqual(['Saved']);
        stop();
    });
    it('closes one in an effect without running it again', () => {
        const id = toast.info('First');
        toast.info('Second');
        const stop = $effect.root(() => {
            $effect(() => {
                toast.dismiss(id);
            });
        });
        flushSync();
        expect(toast.items.map((item) => item.message)).toEqual(['Second']);
        stop();
    });
});
