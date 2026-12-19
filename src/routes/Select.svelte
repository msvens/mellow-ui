<script lang="ts" generics="T extends string">
	import { Select } from '#lib';

	/** A setting on an example page: a compact dropdown with its label on the left. */
	let {
		label,
		options,
		value = $bindable()
	}: { label: string; options: readonly T[]; value: T } = $props();
</script>

<div class="flex items-center gap-2 text-sm text-fg-muted">
	{label}
	<Select
		aria-label={label}
		options={options.map((option) => ({ value: option, label: option }))}
		bind:value
		compact
		class="w-fit"
	/>
</div>
