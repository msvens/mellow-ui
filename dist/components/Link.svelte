<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import type { EitherAttributes } from './attributes.js';

	/** `inherit` takes the colour of the text around it, e.g. a name in a table cell. */
	export type LinkColor = 'link' | 'fg' | 'muted' | 'inherit';
	export type LinkUnderline = 'always' | 'hover' | 'never';

	interface OwnProps {
		/** The text. */
		children: Snippet;
		/**
		 * `link` is the accent; `fg` and `muted` are the colours of text, for links that shouldn't
		 * stand out. `inherit` takes the colour of the text around it, e.g. a name in a table cell.
		 */
		color?: LinkColor;
		/** When it is underlined. */
		underline?: LinkUnderline;
		/** For the link. */
		class?: ClassValue;
	}

	type Taken = keyof OwnProps;

	/**
	 * Without `href` it is a button that looks like a link, for an action in running text that isn't
	 * navigation, such as showing more.
	 *
	 * `H` follows from `href`, as in `ButtonProps`.
	 */
	export type LinkProps<H extends string | undefined = string | undefined> = OwnProps & {
		/** Where it goes. Without it, it is a button. */
		href?: H;
	} & ([H] extends [undefined]
			? Omit<HTMLButtonAttributes, Taken> & { href?: undefined }
			: string extends H
				? EitherAttributes<HTMLButtonAttributes, HTMLAnchorAttributes, Taken | 'href'>
				: Omit<HTMLAnchorAttributes, Taken | 'href'>);
</script>

<script lang="ts" generics="H extends string | undefined = undefined">
	let {
		href,
		children,
		color = 'link',
		underline = 'hover',
		class: cls = '',
		...rest
	}: LinkProps<H> = $props();

	const colorClasses: Record<LinkColor, string> = {
		link: 'soft:text-link hover:soft:text-link/80',
		fg: 'soft:text-fg hover:soft:text-fg/80',
		muted: 'soft:text-fg-muted hover:soft:text-fg',
		inherit: 'soft:text-inherit'
	};

	const underlineClasses: Record<LinkUnderline, string> = {
		always: 'soft:underline',
		hover: 'hover:soft:underline',
		never: 'soft:no-underline'
	};

	// A plain `rest as …` is too complex for TypeScript.
	const loose = (props: object): unknown => props;
	let attributes = $derived(loose(rest));

	let classes = $derived([
		'rounded-sm transition-colors focus-visible:outline-(length:--ui-focus-width) focus-visible:outline-offset-(--ui-focus-offset) focus-visible:outline-(--ui-focus-color)',
		colorClasses[color],
		underlineClasses[underline],
		cls
	]);
</script>

{#if href !== undefined}
	<a {...attributes as HTMLAnchorAttributes} {href} class={classes}>
		{@render children()}
	</a>
{:else}
	<button
		type="button"
		{...attributes as HTMLButtonAttributes}
		class={['cursor-pointer text-left', classes]}
	>
		{@render children()}
	</button>
{/if}
