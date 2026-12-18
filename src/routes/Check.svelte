<script lang="ts">
	let { label, checked = $bindable() }: { label: string; checked: boolean } = $props();
</script>

<label class="flex items-center gap-2 text-sm text-fg-muted">
	<input type="checkbox" bind:checked />
	{label}
</label>
