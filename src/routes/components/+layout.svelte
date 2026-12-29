<script lang="ts">
	import type { Snippet } from 'svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { Link } from '#lib';
	import { pages } from './pages.js';
	import PropsReference from './PropsReference.svelte';

	let { children }: { children: Snippet } = $props();

	let bare = $derived(page.route.id === '/components/navbar/demo');
	/** The overview first, then every component, with what it is for on hover. */
	const menu = [
		{ href: resolve('/components'), name: 'Overview', use: undefined as string | undefined },
		...pages
	];
	let current = $derived(pages.find((p) => p.href === page.url.pathname));
</script>

{#if bare}
	{@render children()}
{:else}
	<div class="gap-12 md:flex">
		<nav aria-label="Components" class="mb-10 shrink-0 md:mb-0 md:w-36">
			<!-- From md up it stays in view and scrolls by itself, so the whole list can be reached
			     without scrolling the page. The padding keeps focus rings inside the scroll area. -->
			<ul
				class="flex flex-wrap gap-x-4 gap-y-2 text-sm md:sticky md:top-28 md:max-h-[calc(100dvh-9rem)] md:[scrollbar-width:thin] md:[scrollbar-color:var(--ui-line)_transparent] md:flex-col md:flex-nowrap md:overflow-y-auto md:p-1"
			>
				{#each menu as { href, name, use }, i (href)}
					{@const active = page.url.pathname === href}
					<li class={i === 0 ? 'md:mb-3' : ''}>
						<Link
							{href}
							title={use}
							color={active ? 'fg' : 'muted'}
							underline="never"
							class={active ? 'font-medium' : ''}
							aria-current={active ? 'page' : undefined}
						>
							{name}
						</Link>
					</li>
				{/each}
			</ul>
		</nav>
		<div class="relative min-w-0 flex-1">
			{#if current}
				<Link href="#props" color="muted" class="absolute top-1.5 right-0 text-sm">Props ↓</Link>
			{/if}
			{@render children()}
			{#if current}<PropsReference name={current.name} />{/if}
		</div>
	</div>
{/if}
