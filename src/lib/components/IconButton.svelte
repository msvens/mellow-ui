<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import type { IconSource } from 'svelte-hero-icons';
	import type { TooltipPlacement } from './Tooltip.svelte';

	export type IconButtonSize = 'small' | 'medium' | 'large';

	interface OwnProps {
		icon?: IconSource;
		/** Content that is not an icon, such as an emoji flag. */
		children?: Snippet;
		/** Tooltip text, and the accessible name unless `aria-label` is given. */
		title: string;
		onclick?: (event: MouseEvent) => void;
		/** For buttons only; a link can't be disabled. */
		disabled?: boolean;
		tooltipPlacement?: TooltipPlacement;
		/** Milliseconds of hover or focus before the tooltip shows. */
		delay?: number;
		size?: IconButtonSize;
		/** Any CSS colour, for a button on top of an image. The icon then inherits its colour. */
		background?: string;
		class?: string;
	}

	type Taken = keyof OwnProps | 'style' | 'onmouseenter' | 'onmouseleave' | 'onfocus' | 'onblur';

	/** With `href` it is a link that looks like a button. Other attributes go to the element. */
	export type IconButtonProps = OwnProps &
		(
			| (Omit<HTMLButtonAttributes, Taken> & { href?: undefined })
			| (Omit<HTMLAnchorAttributes, Taken> & { href: string })
		);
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
		href,
		...rest
	}: IconButtonProps = $props();

	const sizeClasses: Record<IconButtonSize, { button: string; icon: string }> = {
		small: { button: 'h-8 w-8', icon: 'h-5 w-5' },
		medium: { button: 'h-10 w-10', icon: 'h-6 w-6' },
		large: { button: 'h-12 w-12', icon: 'h-8 w-8' }
	};

	let element = $state<HTMLElement>();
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

	let shared = $derived({
		'aria-label': title,
		...rest,
		onclick: (event: MouseEvent) => {
			hide();
			onclick?.(event);
		},
		onmouseenter: show,
		onmouseleave: hide,
		onfocus: show,
		onblur: hide,
		class: [
			'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full transition',
			'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
			'not-disabled:active:scale-90 disabled:cursor-not-allowed disabled:opacity-50',
			background
				? 'not-disabled:hover:brightness-150'
				: 'text-fg-muted not-disabled:hover:bg-surface-hover aria-[current]:text-fg',
			sizeClasses[size].button,
			cls
		]
	});
</script>

{#snippet content()}
	{#if icon}
		<Icon src={icon} class={sizeClasses[size].icon} aria-hidden="true" />
	{:else}
		{@render children?.()}
	{/if}
{/snippet}

{#if href !== undefined}
	<a
		{...shared as HTMLAnchorAttributes}
		{href}
		bind:this={element}
		style:background-color={background}
	>
		{@render content()}
	</a>
{:else}
	<button
		type="button"
		{...shared as HTMLButtonAttributes}
		{disabled}
		bind:this={element}
		style:background-color={background}
	>
		{@render content()}
	</button>
{/if}

<!-- A disabled button gets no mouseleave, so an open tooltip would stay. -->
<Tooltip anchor={element} open={open && !disabled} {title} placement={tooltipPlacement} />
