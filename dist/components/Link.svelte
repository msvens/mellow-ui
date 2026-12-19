<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAnchorAttributes } from 'svelte/elements';

	export type LinkColor = 'link' | 'fg' | 'muted';
	export type LinkUnderline = 'always' | 'hover' | 'never';

	export interface LinkProps extends Omit<HTMLAnchorAttributes, 'children' | 'class' | 'href'> {
		href: string;
		children: Snippet;
		color?: LinkColor;
		underline?: LinkUnderline;
		class?: ClassValue;
	}
</script>

<script lang="ts">
	let {
		href,
		children,
		color = 'link',
		underline = 'hover',
		class: cls = '',
		...rest
	}: LinkProps = $props();

	const colorClasses: Record<LinkColor, string> = {
		link: 'text-link hover:text-link/80',
		fg: 'text-fg hover:text-fg/80',
		muted: 'text-fg-muted hover:text-fg'
	};

	const underlineClasses: Record<LinkUnderline, string> = {
		always: 'underline',
		hover: 'hover:underline',
		never: 'no-underline'
	};
</script>

<a
	{...rest}
	{href}
	class={[
		'rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
		colorClasses[color],
		underlineClasses[underline],
		cls
	]}
>
	{@render children()}
</a>
