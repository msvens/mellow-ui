<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import type { EitherAttributes } from './attributes.js';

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

	/**
	 * With `href` it is a link that looks like a button. Other attributes go to the element.
	 *
	 * `H` follows from `href`. A plain union of the two would be simpler, but then TypeScript can't
	 * tell which one it is when `href` is left out, and event handlers get no types.
	 */
	export type ButtonProps<H extends string | undefined = string | undefined> = OwnProps & {
		href?: H;
	} & ([H] extends [undefined]
			? Omit<HTMLButtonAttributes, keyof OwnProps> & { href?: undefined }
			: string extends H
				? EitherAttributes<HTMLButtonAttributes, HTMLAnchorAttributes, keyof OwnProps | 'href'>
				: Omit<HTMLAnchorAttributes, keyof OwnProps | 'href'>);
</script>

<script lang="ts" generics="H extends string | undefined = undefined">
	let {
		children,
		variant = 'contained',
		color = 'default',
		fullWidth = false,
		compact = false,
		class: cls = '',
		href,
		...rest
	}: ButtonProps<H> = $props();

	// A plain `rest as …` is too complex for TypeScript.
	const loose = (props: object): unknown => props;
	let attributes = $derived(loose(rest));

	// The hover shade is mixed rather than taken from `line`, which some palettes set to the same
	// colour as `surface-hover`. Warning and error look the same in every app.
	const colorClasses: Record<ButtonColor, Record<ButtonVariant, string>> = {
		default: {
			text: 'soft:text-fg hover:soft:bg-surface-hover',
			outlined: 'soft:border-line soft:text-fg hover:soft:bg-surface-hover',
			contained:
				'soft:bg-surface-hover soft:text-fg hover:soft:bg-[color-mix(in_oklab,var(--ui-surface-hover),var(--ui-fg)_10%)]'
		},
		primary: {
			text: 'soft:text-link hover:soft:bg-link/10',
			outlined: 'soft:border-link soft:text-link hover:soft:bg-link/10',
			contained: 'soft:bg-accent soft:text-on-accent hover:soft:bg-accent/90'
		},
		warning: {
			text: 'soft:text-warning-text hover:soft:bg-warning-line/10',
			outlined: 'soft:border-warning-line soft:text-warning-text hover:soft:bg-warning-line/10',
			contained: 'soft:bg-warning soft:text-on-warning hover:soft:bg-warning-hover'
		},
		error: {
			text: 'soft:text-danger-text hover:soft:bg-danger-line/10',
			outlined: 'soft:border-danger-line soft:text-danger-text hover:soft:bg-danger-line/10',
			contained: 'soft:bg-danger soft:text-on-danger hover:soft:bg-danger-hover'
		}
	};

	let classes = $derived([
		'inline-flex cursor-pointer items-center justify-center soft:rounded border leading-5 transition-colors',
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
		'disabled:cursor-not-allowed disabled:opacity-50',
		// As high as the fields, which have a border too.
		compact
			? 'soft:px-3 soft:py-1.5 soft:text-xs md:soft:text-sm'
			: 'soft:px-4 soft:py-2 soft:text-sm',
		variant !== 'outlined' && 'soft:border-transparent',
		// Not in the way of a shadow class from the app.
		variant !== 'text' && 'soft:[box-shadow:var(--ui-button-shadow)]',
		fullWidth && 'w-full',
		colorClasses[color][variant],
		cls
	]);
</script>

{#if href !== undefined}
	<a {...attributes as HTMLAnchorAttributes} {href} class={classes}>{@render children()}</a>
{:else}
	<button type="button" {...attributes as HTMLButtonAttributes} class={classes}>
		{@render children()}
	</button>
{/if}
