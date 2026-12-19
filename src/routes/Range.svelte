<script lang="ts">
	interface Props {
		label: string;
		value: number;
		min: number;
		max: number;
		step?: number;
	}

	let { label, value = $bindable(), min, max, step = 1 }: Props = $props();
</script>

<label class="flex items-center gap-2 text-sm text-fg-muted">
	{label}
	<input type="range" bind:value {min} {max} {step} class="w-28 accent-accent" />
	<span class="w-8 text-fg tabular-nums">{value}</span>
</label>
