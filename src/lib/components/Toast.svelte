<script lang="ts">
	/** One message. Internal to `Toaster`. */
	import {
		CheckCircle,
		ExclamationCircle,
		ExclamationTriangle,
		Icon,
		InformationCircle,
		XMark,
		type IconSource
	} from 'svelte-hero-icons';
	import type { ToastItem, ToastSeverity } from '../stores/toast.svelte.js';

	interface Props {
		item: ToastItem;
		paused: boolean;
		closeLabel: string;
		onclose: () => void;
	}

	let { item, paused, closeLabel, onclose }: Props = $props();

	const looks: Record<ToastSeverity, { icon: IconSource; colors: string }> = {
		success: { icon: CheckCircle, colors: 'bg-accent/(--ui-fill) text-on-accent' },
		info: { icon: InformationCircle, colors: 'bg-accent/(--ui-fill) text-on-accent' },
		// As on `Button`.
		warning: {
			icon: ExclamationTriangle,
			colors: 'bg-warning/(--ui-fill) text-on-warning'
		},
		error: { icon: ExclamationCircle, colors: 'bg-danger/(--ui-fill) text-on-danger' }
	};
	let look = $derived(looks[item.severity]);

	// Not a CSS animation: that would run again when the toasts move into a dialog. Nor Svelte's
	// `fly`, which needs more than jsdom has, and so breaks the tests of apps.
	function slideIn(node: HTMLElement) {
		if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
		node.animate?.([{ transform: 'translateX(100%)' }, { transform: 'none' }], {
			duration: 300,
			easing: 'ease-out'
		});
	}

	/** Never so little that it closes as soon as the mouse leaves. */
	const LEAST = 1000;
	let left: number | undefined;

	$effect(() => {
		if (paused || item.duration <= 0) return;
		const start = Date.now();
		const wait = left ?? item.duration;
		const timer = setTimeout(() => onclose(), wait);
		return () => {
			clearTimeout(timer);
			left = Math.max(LEAST, wait - (Date.now() - start));
		};
	});
</script>

<div
	role={item.severity === 'error' ? 'alert' : undefined}
	{@attach slideIn}
	class={[
		'pointer-events-auto flex w-fit max-w-full min-w-[min(18rem,100%)] items-center gap-3 rounded-(--ui-radius-field) px-4 py-3 [box-shadow:var(--ui-shadow-dialog)] [backdrop-filter:var(--ui-panel-backdrop)]',
		look.colors
	]}
>
	<Icon src={look.icon} class="size-6 shrink-0" aria-hidden="true" />
	<p class="min-w-0 flex-1 text-sm wrap-anywhere">{item.message}</p>
	<button
		type="button"
		aria-label={closeLabel}
		onclick={onclose}
		class="shrink-0 cursor-pointer rounded-sm hover:opacity-70 focus-visible:outline-(length:--ui-focus-width) focus-visible:outline-current"
	>
		<Icon src={XMark} class="size-5" aria-hidden="true" />
	</button>
</div>
