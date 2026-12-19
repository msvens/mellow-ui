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
		link: 'soft:text-link hover:soft:text-link/80',
		fg: 'soft:text-fg hover:soft:text-fg/80',
		muted: 'soft:text-fg-muted hover:soft:text-fg'
	};

	const underlineClasses: Record<LinkUnderline, string> = {
		always: 'soft:underline',
		hover: 'hover:soft:underline',
		never: 'soft:no-underline'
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
