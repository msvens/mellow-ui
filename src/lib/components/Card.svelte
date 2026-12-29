<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	interface OwnProps {
		/** What is in it. */
		children: Snippet;
		/** The element, e.g. `section` or `li` for a list of cards. */
		as?: 'div' | 'section' | 'article' | 'li';
		/** For the box. Its corners, line, colours and padding give way to these, e.g. `p-8`. */
		class?: string;
	}

	/** Other attributes go to the box. */
	export type CardProps = OwnProps & Omit<HTMLAttributes<HTMLElement>, keyof OwnProps>;
</script>

<script lang="ts">
	/** A box with the theme's corners and line around a part of the page. */
	let { children, as = 'div', class: cls = '', ...rest }: CardProps = $props();
</script>

<svelte:element
	this={as}
	{...rest}
	class={[
		'border-(length:--ui-border-width) [backdrop-filter:var(--ui-card-backdrop)] base:rounded-(--ui-radius-box) base:border-line base:bg-(--ui-card-bg) base:p-4',
		cls
	]}
>
	{@render children()}
</svelte:element>
