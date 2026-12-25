<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import type { EitherAttributes } from './attributes.js';

	export type ButtonVariant = 'text' | 'outlined' | 'contained';
	export type ButtonColor = 'default' | 'primary' | 'warning' | 'error';

	interface OwnProps {
		/** The label. */
		children: Snippet;
		/**
		 * `contained` is filled, `outlined` has a border, `text` has neither, for the least
		 * important actions.
		 */
		variant?: ButtonVariant;
		/**
		 * `primary` for the main action of a page or dialog; `warning` and `error` for one with
		 * consequences, such as deleting.
		 */
		color?: ButtonColor;
		/** As wide as its container. */
		fullWidth?: boolean;
		/** Smaller padding and text, for rows of controls. */
		compact?: boolean;
		/** For the button, e.g. its margin. */
		class?: string;
	}

	/**
	 * With `href` it is a link that looks like a button. Other attributes go to the element.
	 *
	 * `H` follows from `href`. A plain union of the two would be simpler, but then TypeScript can't
	 * tell which one it is when `href` is left out, and event handlers get no types.
	 */
	export type ButtonProps<H extends string | undefined = string | undefined> = OwnProps & {
		/** Makes it a link, to here. */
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
			outlined:
				'soft:border-[var(--ui-button-border,var(--ui-line))] soft:text-fg hover:soft:bg-surface-hover',
			contained:
				'soft:bg-surface-hover soft:text-fg hover:soft:bg-[color-mix(in_oklab,var(--ui-surface-hover),var(--ui-fg)_10%)]'
		},
		primary: {
			text: 'soft:text-link hover:soft:bg-link/10',
			outlined:
				'soft:border-[var(--ui-button-border,var(--ui-link))] soft:text-link hover:soft:bg-link/10',
			contained: 'soft:bg-accent soft:text-on-accent hover:soft:bg-accent/90'
		},
		warning: {
			text: 'soft:text-warning-text hover:soft:bg-warning-line/10',
			outlined:
				'soft:border-[var(--ui-button-border,var(--ui-warning-line))] soft:text-warning-text hover:soft:bg-warning-line/10',
			contained: 'soft:bg-warning soft:text-on-warning hover:soft:bg-warning-hover'
		},
		error: {
			text: 'soft:text-danger-text hover:soft:bg-danger-line/10',
			outlined:
				'soft:border-[var(--ui-button-border,var(--ui-danger-line))] soft:text-danger-text hover:soft:bg-danger-line/10',
			contained: 'soft:bg-danger soft:text-on-danger hover:soft:bg-danger-hover'
		}
	};

	let classes = $derived([
		'inline-flex cursor-pointer items-center justify-center soft:rounded-(--ui-radius-button) border-(length:--ui-border-width) leading-5 transition-[color,background-color,border-color,translate,box-shadow]',
		'font-(--ui-button-weight) [text-transform:var(--ui-button-case)] [letter-spacing:var(--ui-tracking,inherit)]',
		'not-disabled:active:soft:translate-(--ui-button-press)',
		'focus-visible:outline-(length:--ui-focus-width) focus-visible:outline-offset-(--ui-focus-offset) focus-visible:outline-(--ui-focus-color)',
		'disabled:cursor-not-allowed disabled:opacity-50',
		// As high as the fields, which have a border too.
		compact
			? 'soft:px-[calc(var(--ui-button-px)*0.75)] soft:py-[calc(var(--ui-field-py)*0.75)] soft:text-xs md:soft:text-sm'
			: 'soft:px-(--ui-button-px) soft:py-(--ui-field-py) soft:text-sm',
		variant !== 'outlined' && 'soft:border-[var(--ui-button-border,transparent)]',
		// Not in the way of a shadow class from the app.
		variant !== 'text' && [
			'soft:[box-shadow:var(--ui-button-shadow)]',
			'not-disabled:active:soft:[box-shadow:var(--ui-button-shadow-pressed)]'
		],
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
