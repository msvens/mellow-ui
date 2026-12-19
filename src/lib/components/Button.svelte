<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';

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

	/** With `href` it is a link that looks like a button. Other attributes go to the element. */
	export type ButtonProps = OwnProps &
		(
			| (Omit<HTMLButtonAttributes, keyof OwnProps> & { href?: undefined })
			| (Omit<HTMLAnchorAttributes, keyof OwnProps> & { href: string })
		);
</script>

<script lang="ts">
	let {
		children,
		variant = 'contained',
		color = 'default',
		fullWidth = false,
		compact = false,
		class: cls = '',
		href,
		...rest
	}: ButtonProps = $props();

	// The hover shade is mixed rather than taken from `line`, which some palettes set to the same
	// colour as `surface-hover`. Warning and error look the same in every app.
	const colorClasses: Record<ButtonColor, Record<ButtonVariant, string>> = {
		default: {
			text: 'text-fg hover:bg-surface-hover',
			outlined: 'border-line text-fg hover:bg-surface-hover',
			contained:
				'bg-surface-hover text-fg hover:bg-[color-mix(in_oklab,var(--ui-surface-hover),var(--ui-fg)_10%)]'
		},
		primary: {
			text: 'text-link hover:bg-link/10',
			outlined: 'border-link text-link hover:bg-link/10',
			contained: 'bg-accent text-on-accent hover:bg-accent/90'
		},
		warning: {
			text: 'text-amber-700 hover:bg-amber-500/10 dark:text-amber-400',
			outlined: 'border-amber-500 text-amber-700 hover:bg-amber-500/10 dark:text-amber-400',
			contained: 'bg-amber-400 text-black hover:bg-amber-500'
		},
		error: {
			text: 'text-red-600 hover:bg-red-500/10 dark:text-red-400',
			outlined: 'border-red-500 text-red-600 hover:bg-red-500/10 dark:text-red-400',
			contained: 'bg-red-600 text-white hover:bg-red-700'
		}
	};

	let classes = $derived([
		'inline-flex cursor-pointer items-center justify-center rounded border leading-5 transition-colors',
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
		'disabled:cursor-not-allowed disabled:opacity-50',
		// As high as the fields, which have a border too.
		compact ? 'px-3 py-1.5 text-xs md:text-sm' : 'px-4 py-2 text-sm',
		variant !== 'outlined' && 'border-transparent',
		// Not in the way of a shadow class from the app.
		variant !== 'text' && '[:where(&)]:[box-shadow:var(--ui-button-shadow)]',
		fullWidth && 'w-full',
		colorClasses[color][variant],
		cls
	]);
</script>

{#if href !== undefined}
	<a {...rest as HTMLAnchorAttributes} {href} class={classes}>{@render children()}</a>
{:else}
	<button type="button" {...rest as HTMLButtonAttributes} class={classes}>
		{@render children()}
	</button>
{/if}
