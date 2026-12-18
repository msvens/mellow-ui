<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import { Link } from '#lib';
	import { pages } from './pages.js';

	let { children }: { children: Snippet } = $props();

	let bare = $derived(page.url.pathname === '/components/navbar/demo');
</script>

{#if bare}
	{@render children()}
{:else}
	<div class="gap-12 md:flex">
		<nav aria-label="Components" class="mb-10 shrink-0 md:mb-0 md:w-36">
			<ul class="flex flex-wrap gap-x-4 gap-y-2 text-sm md:sticky md:top-28 md:flex-col">
				{#each pages as { href, name } (href)}
					{@const active = page.url.pathname === href}
					<li>
						<Link
							{href}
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
		<div class="min-w-0 flex-1">{@render children()}</div>
	</div>
{/if}
