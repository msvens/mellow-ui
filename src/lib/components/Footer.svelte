<script module lang="ts">
	export interface FooterLink {
		/** Where it goes. */
		href: string;
		/** Its text. */
		label: string;
	}

	export interface FooterProps {
		/** In this order. */
		links: FooterLink[];
		/** Less space and smaller text. */
		dense?: boolean;
		/** Accessible name of the links as a group. */
		label?: string;
		/** For the footer. */
		class?: string;
	}
</script>

<script lang="ts">
	let { links, dense = false, label = 'Footer', class: cls = '' }: FooterProps = $props();
</script>

<footer class={['w-full', cls]}>
	<nav
		aria-label={label}
		class={[
			'mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-y-2 px-4',
			dense ? 'gap-x-4 pt-4 pb-2 text-[10px]' : 'gap-x-5 py-6 text-xs md:text-sm'
		]}
	>
		{#each links as link (link.href)}
			<a
				href={link.href}
				class="rounded-sm font-light text-fg-muted uppercase transition-colors hover:text-fg focus-visible:outline-(length:--ui-focus-width) focus-visible:outline-offset-(--ui-focus-offset) focus-visible:outline-(--ui-focus-color)"
			>
				{link.label}
			</a>
		{/each}
	</nav>
</footer>
