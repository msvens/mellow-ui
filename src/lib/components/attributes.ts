import type { HTMLAttributes } from 'svelte/elements';

// `any` element: the handlers then fit both, and still know which event they get.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Common = HTMLAttributes<any>;

type Get<T, K> = K extends keyof T ? T[K] : never;

/**
 * The attributes of one of two elements, where it isn't known until it runs which one it is: `href`
 * is a variable that may be empty, or all the props are passed on from somewhere else.
 *
 * A plain `A | B` would do, but then TypeScript gives event handlers no types.
 */
export type EitherAttributes<A, B, Taken extends PropertyKey> = Omit<Common, Taken> & {
	[K in Exclude<keyof A | keyof B, keyof Common | Taken>]?: Get<A, K> | Get<B, K>;
};
