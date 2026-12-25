<script lang="ts">
	import docs from 'virtual:props-reference';
	import type { TypeDoc } from '../../props/extract.ts';

	/** The component, as exported. */
	let { name }: { name: string } = $props();

	let doc = $derived(docs.find((d) => d.name === name));

	// Comments use backticks for code, as in Markdown.
	const pieces = (text: string) => text.split('`').map((text, i) => ({ text, code: i % 2 === 1 }));
</script>

{#snippet prose(text: string)}
	{#each pieces(text) as piece, i (i)}
		{#if piece.code}<code class="text-[0.9em]">{piece.text}</code>{:else}{piece.text}{/if}
	{/each}
{/snippet}

{#snippet list(type: TypeDoc)}
	{#if type.description}
		<p class="mt-2 text-sm text-fg-muted">{@render prose(type.description)}</p>
	{/if}
	<ul class="mt-4 border-b border-line">
		{#each type.props as prop (prop.name)}
			<li class="border-t border-line py-3">
				<div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
					<code class="font-medium">{prop.name}</code>
					<code class="text-sm break-all text-fg-muted">{prop.type}</code>
					{#if prop.required}<span class="text-xs text-danger-text">required</span>{/if}
					{#if prop.bindable}<span class="text-xs text-fg-muted">bindable</span>{/if}
				</div>
				<p class="mt-1 text-sm">{@render prose(prop.description)}</p>
				{#if prop.default}
					<p class="mt-1 text-xs text-fg-muted">
						Default: {@render prose(prop.default)}
					</p>
				{/if}
			</li>
		{/each}
	</ul>
{/snippet}

{#if doc}
	<section aria-labelledby="props" class="mt-16">
		<h2 id="props" class="scroll-mt-24 text-lg font-medium">Props</h2>
		{@render list(doc)}
		{#each doc.related as type (type.name)}
			<h3 class="mt-10 font-medium"><code>{type.name}</code></h3>
			{@render list(type)}
		{/each}
	</section>
{/if}
