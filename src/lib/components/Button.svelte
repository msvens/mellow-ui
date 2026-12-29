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
			text: 'base:text-fg hover:base:bg-surface-hover',
			outlined:
				'base:border-[var(--ui-button-border,var(--ui-line))] base:text-fg hover:base:bg-surface-hover',
			contained:
				'base:bg-surface-hover base:text-fg hover:base:bg-[color-mix(in_oklab,var(--ui-surface-hover),var(--ui-fg)_10%)]'
		},
		primary: {
			text: 'base:text-link hover:base:bg-link/10',
			outlined:
				'base:border-[var(--ui-button-border,var(--ui-link))] base:text-link hover:base:bg-link/10',
			contained:
				'base:bg-accent/(--ui-fill) base:text-on-accent hover:base:bg-accent/[calc(var(--ui-fill)*0.9)]'
		},
		warning: {
			text: 'base:text-warning-text hover:base:bg-warning-line/10',
			outlined:
				'base:border-[var(--ui-button-border,var(--ui-warning-line))] base:text-warning-text hover:base:bg-warning-line/10',
			contained:
				'base:bg-warning/(--ui-fill) base:text-on-warning hover:base:bg-warning-hover/(--ui-fill)'
		},
		error: {
			text: 'base:text-danger-text hover:base:bg-danger-line/10',
			outlined:
				'base:border-[var(--ui-button-border,var(--ui-danger-line))] base:text-danger-text hover:base:bg-danger-line/10',
			contained:
				'base:bg-danger/(--ui-fill) base:text-on-danger hover:base:bg-danger-hover/(--ui-fill)'
		}
	};

	let classes = $derived([
		'inline-flex cursor-pointer items-center justify-center base:rounded-(--ui-radius-button) border-(length:--ui-border-width) leading-5 transition-[color,background-color,border-color,translate,scale,box-shadow]',
		// Springs move it, never colour it: see --ui-ease-spring.
		'duration-[var(--ui-duration),var(--ui-duration),var(--ui-duration),var(--ui-duration-spring),var(--ui-duration-spring),var(--ui-duration)] ease-[var(--ui-ease),var(--ui-ease),var(--ui-ease),var(--ui-ease-spring),var(--ui-ease-spring),var(--ui-ease)]',
		'font-(--ui-button-weight) [text-transform:var(--ui-button-case)] [letter-spacing:var(--ui-tracking,inherit)]',
		'not-disabled:active:base:translate-(--ui-button-press) not-disabled:active:scale-(--ui-button-press-scale)',
		'focus-visible:outline-(length:--ui-focus-width) focus-visible:outline-offset-(--ui-focus-offset) focus-visible:outline-(--ui-focus-color)',
		'disabled:cursor-not-allowed disabled:opacity-50',
		// As high as the fields, which have a border too.
		compact
			? 'base:px-[calc(var(--ui-button-px)*0.75)] base:py-[calc(var(--ui-field-py)*0.75)] base:text-xs md:base:text-sm'
			: 'base:px-(--ui-button-px) base:py-(--ui-field-py) base:text-sm',
		variant !== 'outlined' && 'base:border-[var(--ui-button-border,transparent)]',
		// Not in the way of a shadow class from the app.
		variant !== 'text' && [
			'base:[box-shadow:var(--ui-button-shadow)]',
			'not-disabled:active:base:[box-shadow:var(--ui-button-shadow-pressed)]'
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
