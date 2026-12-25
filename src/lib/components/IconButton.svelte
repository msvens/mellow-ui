<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import type { EitherAttributes } from './attributes.js';
	import type { IconSource } from 'svelte-hero-icons';
	import type { TooltipPlacement } from './Tooltip.svelte';

	export type IconButtonSize = 'small' | 'medium' | 'large';

	interface OwnProps {
		/** A Heroicon from `svelte-hero-icons`. Or give `children`. */
		icon?: IconSource;
		/** Content that is not an icon, such as an emoji flag. */
		children?: Snippet;
		/** Tooltip text, and the accessible name unless `aria-label` is given. */
		title: string;
		/** Called on a click, with its event. */
		onclick?: (event: MouseEvent) => void;
		/** For buttons only; a link can't be disabled. */
		disabled?: boolean;
		/** Where the tooltip goes. */
		tooltipPlacement?: TooltipPlacement;
		/** Milliseconds of hover or focus before the tooltip shows. */
		delay?: number;
		/** 32, 40 or 48 pixels square. */
		size?: IconButtonSize;
		/** Turns the icon while something runs, e.g. a refresh, and tells screen readers it is busy. */
		busy?: boolean;
		/** Any CSS colour, for a button on top of an image. The icon then inherits its colour. */
		background?: string;
		/** For the button, e.g. its margin. */
		class?: string;
	}

	type Taken = keyof OwnProps | 'style' | 'onmouseenter' | 'onmouseleave' | 'onfocus' | 'onblur';

	/**
	 * With `href` it is a link that looks like a button. Other attributes go to the element.
	 *
	 * `H` follows from `href`, as in `ButtonProps`.
	 */
	export type IconButtonProps<H extends string | undefined = string | undefined> = OwnProps & {
		/** Makes it a link, to here. */
		href?: H;
	} & ([H] extends [undefined]
			? Omit<HTMLButtonAttributes, Taken> & { href?: undefined }
			: string extends H
				? EitherAttributes<HTMLButtonAttributes, HTMLAnchorAttributes, Taken | 'href'>
				: Omit<HTMLAnchorAttributes, Taken | 'href'>);
</script>

<script lang="ts" generics="H extends string | undefined = undefined">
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
		busy = false,
		background,
		class: cls = '',
		disabled = false,
		onclick,
		href,
		...rest
	}: IconButtonProps<H> = $props();

	const sizeClasses: Record<IconButtonSize, { button: string; icon: string }> = {
		small: { button: 'soft:size-8', icon: 'h-5 w-5' },
		medium: { button: 'soft:size-10', icon: 'h-6 w-6' },
		large: { button: 'soft:size-12', icon: 'h-8 w-8' }
	};

	// A plain `rest as …` is too complex for TypeScript.
	const loose = (props: object): unknown => props;
	let attributes = $derived(loose(rest));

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
		'aria-busy': busy || undefined,
		...(attributes as object),
		onclick: (event: MouseEvent) => {
			hide();
			onclick?.(event);
		},
		onmouseenter: show,
		onmouseleave: hide,
		onfocus: show,
		onblur: hide,
		class: [
			'inline-flex shrink-0 cursor-pointer items-center justify-center soft:rounded-(--ui-radius-icon) transition',
			'focus-visible:outline-(length:--ui-focus-width) focus-visible:outline-offset-(--ui-focus-offset) focus-visible:outline-(--ui-focus-color)',
			'not-disabled:active:scale-90 disabled:cursor-not-allowed disabled:opacity-50',
			background
				? 'not-disabled:hover:brightness-150'
				: 'soft:text-fg-muted not-disabled:hover:soft:bg-surface-hover aria-[current]:soft:text-fg',
			sizeClasses[size].button,
			cls
		]
	});
</script>

{#snippet glyph()}
	{#if icon}
		<Icon src={icon} class={sizeClasses[size].icon} aria-hidden="true" />
	{:else}
		{@render children?.()}
	{/if}
{/snippet}

{#snippet content()}
	{#if busy}
		<span class="flex motion-safe:animate-spin">{@render glyph()}</span>
	{:else}
		{@render glyph()}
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
