<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import type { IconSource } from 'svelte-hero-icons';
	import type { TooltipPlacement } from './Tooltip.svelte';

	export type IconButtonSize = 'small' | 'medium' | 'large';

	type Handled = 'onmouseenter' | 'onmouseleave' | 'onfocus' | 'onblur';

	export interface IconButtonProps extends Omit<
		HTMLButtonAttributes,
		'children' | 'class' | 'style' | 'title' | Handled
	> {
		icon?: IconSource;
		/** Content that is not an icon, such as an emoji flag. */
		children?: Snippet;
		/** Tooltip text, and the accessible name unless `aria-label` is given. */
		title: string;
		tooltipPlacement?: TooltipPlacement;
		/** Milliseconds of hover or focus before the tooltip shows. */
		delay?: number;
		size?: IconButtonSize;
		/** Any CSS colour, for a button on top of an image. The icon then inherits its colour. */
		background?: string;
		class?: string;
	}
</script>

<script lang="ts">
	/**
	 * The tooltip is ours rather than a native `title`, which never shows for keyboard users.
	 */
	import { onDestroy } from 'svelte';
	import { Icon } from 'svelte-hero-icons';
	import Tooltip from './Tooltip.svelte';

	let {
		icon,
		children,
		title,
		tooltipPlacement = 'bottom',
		delay = 1000,
		size = 'medium',
		background,
		class: cls = '',
		disabled = false,
		onclick,
		...rest
	}: IconButtonProps = $props();

	const sizeClasses: Record<IconButtonSize, { button: string; icon: string }> = {
		small: { button: 'h-8 w-8', icon: 'h-5 w-5' },
		medium: { button: 'h-10 w-10', icon: 'h-6 w-6' },
		large: { button: 'h-12 w-12', icon: 'h-8 w-8' }
	};

	let button = $state<HTMLButtonElement>();
	let open = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	function show() {
		clearTimeout(timer);
		if (delay <= 0) open = true;
		else timer = setTimeout(() => (open = true), delay);
	}

	function hide() {
		clearTimeout(timer);
		open = false;
	}

	onDestroy(() => clearTimeout(timer));
</script>

<button
	type="button"
	aria-label={title}
	{...rest}
	bind:this={button}
	{disabled}
	onclick={(event) => {
		hide();
		onclick?.(event);
	}}
	onmouseenter={show}
	onmouseleave={hide}
	onfocus={show}
	onblur={hide}
	style:background-color={background}
	class={[
		'inline-flex cursor-pointer items-center justify-center rounded-full transition',
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
		'enabled:active:scale-90 disabled:cursor-not-allowed disabled:opacity-50',
		background ? 'enabled:hover:brightness-150' : 'text-fg-muted enabled:hover:bg-surface-hover',
		sizeClasses[size].button,
		cls
	]}
>
	{#if icon}
		<Icon src={icon} class={sizeClasses[size].icon} aria-hidden="true" />
	{:else}
		{@render children?.()}
	{/if}
</button>

<!-- A disabled button gets no mouseleave, so an open tooltip would stay. -->
<Tooltip anchor={button} open={open && !disabled} {title} placement={tooltipPlacement} />
