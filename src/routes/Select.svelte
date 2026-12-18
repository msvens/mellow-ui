<script lang="ts" generics="T extends string">
	let {
		label,
		options,
		value = $bindable()
	}: { label: string; options: readonly T[]; value: T } = $props();
</script>

<label class="flex items-center gap-2 text-sm text-fg-muted">
	{label}
	<select bind:value class="rounded border border-line bg-surface px-2 py-1 text-fg">
		{#each options as option (option)}<option>{option}</option>{/each}
	</select>
</label>
