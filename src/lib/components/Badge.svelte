<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	export type BadgeTone = 'muted' | 'info' | 'success' | 'warning' | 'error';
	export type BadgeVariant = 'tinted' | 'solid' | 'outlined';

	interface OwnProps {
		/** The text. */
		children: Snippet;
		/** What it says about its thing. Colours for other things, e.g. categories, go in `class`. */
		tone?: BadgeTone;
		/** `tinted` for labels, `solid` to stand out, e.g. a count, `outlined` for quiet tags. */
		variant?: BadgeVariant;
		/** Read out in place of the text, e.g. "2 need attention" for a count of 2. */
		label?: string;
		/** More about it, on hover and focus. The badge can then be focused, and shows an ⓘ. */
		tooltip?: string;
		/** For the badge. Its colours, corners, padding, text size and weight give way to these. */
		class?: string;
	}

	/** Other attributes go to the badge. */
	export type BadgeProps = OwnProps & Omit<HTMLAttributes<HTMLElement>, keyof OwnProps>;
</script>

<script lang="ts">
	import { Icon, InformationCircle } from 'svelte-hero-icons';
	import Tooltip from './Tooltip.svelte';

	/** A short label next to something, such as a status, a count or a tag. */
	let {
		children,
		tone = 'muted',
		variant = 'tinted',
		label,
		tooltip,
		class: cls = '',
		...rest
	}: BadgeProps = $props();

	const uid = $props.id();
	let element = $state<HTMLElement>();
	let showTooltip = $state(false);

	// Written out in full so Tailwind finds them.
	const looks: Record<BadgeVariant, Record<BadgeTone, string>> = {
		tinted: {
			muted: 'base:bg-surface-hover base:text-fg-muted',
			info: 'base:bg-link/10 base:text-link',
			success: 'base:bg-success-line/10 base:text-success-text',
			warning: 'base:bg-warning-line/15 base:text-warning-text',
			error: 'base:bg-danger-line/10 base:text-danger-text'
		},
		solid: {
			muted: 'base:bg-fg-muted base:text-surface',
			info: 'base:bg-accent/(--ui-fill) base:text-on-accent',
			success: 'base:bg-success/(--ui-fill) base:text-on-success',
			warning: 'base:bg-warning/(--ui-fill) base:text-on-warning',
			error: 'base:bg-danger/(--ui-fill) base:text-on-danger'
		},
		outlined: {
			muted: 'base:border-line base:text-fg',
			info: 'base:border-link/40 base:text-link',
			success: 'base:border-success-line base:text-success-text',
			warning: 'base:border-warning-line base:text-warning-text',
			error: 'base:border-danger-line base:text-danger-text'
		}
	};

	let classes = $derived([
		'inline-flex items-center gap-1 align-middle whitespace-nowrap base:text-xs base:font-medium',
		'base:rounded-(--ui-radius-badge) base:px-2 base:py-0.5',
		variant === 'outlined'
			? 'border-(length:--ui-border-width) base:bg-transparent'
			: 'border-(length:--ui-border-width) border-transparent',
		looks[variant][tone],
		cls
	]);
</script>

{#snippet content()}
	{#if label}
		<span aria-hidden="true">{@render children()}</span>
		<span class="sr-only">{label}</span>
	{:else}
		{@render children()}
	{/if}
{/snippet}

{#if tooltip}
	<!-- A button, so that it can be focused, which shows the tooltip to keyboard users. -->
	<button
		{...rest}
		type="button"
		bind:this={element}
		aria-describedby="{uid}-tooltip"
		class={[
			classes,
			'cursor-help focus-visible:outline-2 focus-visible:outline-(--ui-focus-color)'
		]}
		onmouseenter={() => (showTooltip = true)}
		onmouseleave={() => (showTooltip = false)}
		onfocus={() => (showTooltip = true)}
		onblur={() => (showTooltip = false)}
		onkeydown={(event) => {
			if (event.key === 'Escape') showTooltip = false;
		}}
	>
		{@render content()}
		<Icon src={InformationCircle} class="size-3.5" aria-hidden="true" />
	</button>
	<!-- Always there, for `aria-describedby`; the bubble is for the eyes. -->
	<span id="{uid}-tooltip" class="sr-only">{tooltip}</span>
	<Tooltip anchor={element} open={showTooltip} title={tooltip} placement="top" />
{:else}
	<span {...rest} class={classes}>{@render content()}</span>
{/if}
