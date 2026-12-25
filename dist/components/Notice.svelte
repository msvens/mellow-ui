<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	export type NoticeTone = 'muted' | 'info' | 'success' | 'warning' | 'error';
	/** A box that stands out, or a quiet line, e.g. for loading and empty states. */
	export type NoticeVariant = 'box' | 'line';

	/** Other attributes go to the element. */
	export interface NoticeProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
		/** The message. It may hold links. */
		children: Snippet;
		/** `info` for a box, `muted` for a line, unless given. */
		tone?: NoticeTone;
		variant?: NoticeVariant;
		/** Where the text of a line goes. */
		align?: 'center' | 'start';
		/** For the box only. `false` leaves out the tone's icon. */
		icon?: boolean;
		/**
		 * Read out when it appears or changes: for a message that comes while the page is open, such
		 * as a failed save. A notice that is there from the start doesn't need it.
		 */
		live?: boolean;
		/** For the box or line, e.g. its margin. */
		class?: string;
	}
</script>

<script lang="ts">
	/**
	 * A message in the page. The box has the tone's icon as well as its colour, so it isn't told by
	 * colour alone.
	 */
	import {
		CheckCircle,
		ExclamationCircle,
		ExclamationTriangle,
		Icon,
		InformationCircle,
		type IconSource
	} from 'svelte-hero-icons';

	let {
		children,
		tone: givenTone,
		variant = 'box',
		align = 'center',
		icon = true,
		live = false,
		class: cls = '',
		...rest
	}: NoticeProps = $props();

	let tone = $derived(givenTone ?? (variant === 'box' ? 'info' : 'muted'));

	const icons: Record<NoticeTone, IconSource> = {
		muted: InformationCircle,
		info: InformationCircle,
		success: CheckCircle,
		warning: ExclamationTriangle,
		error: ExclamationCircle
	};

	// Written out in full so Tailwind finds them. The box is tinted with the tone's line colour.
	const boxes: Record<NoticeTone, { box: string; icon: string }> = {
		muted: { box: 'soft:border-line soft:bg-surface-hover', icon: 'text-fg-muted' },
		info: { box: 'soft:border-link/30 soft:bg-link/5', icon: 'text-link' },
		success: {
			box: 'soft:border-success-line/30 soft:bg-success-line/5',
			icon: 'text-success-text'
		},
		warning: {
			box: 'soft:border-warning-line/40 soft:bg-warning-line/10',
			icon: 'text-warning-text'
		},
		error: { box: 'soft:border-danger-line/30 soft:bg-danger-line/5', icon: 'text-danger-text' }
	};
	const lines: Record<NoticeTone, string> = {
		muted: 'soft:text-fg-muted',
		info: 'soft:text-fg-muted',
		success: 'soft:text-success-text',
		warning: 'soft:text-warning-text',
		error: 'soft:text-danger-text'
	};

	let role = $derived(live ? (tone === 'error' ? 'alert' : 'status') : undefined);
</script>

{#if variant === 'box'}
	<div
		{role}
		{...rest}
		class={[
			'flex items-start gap-3 border-(length:--ui-border-width) text-sm soft:rounded-(--ui-radius-box) soft:p-4 soft:text-fg',
			boxes[tone].box,
			cls
		]}
	>
		{#if icon}
			<Icon src={icons[tone]} class={['size-5 shrink-0', boxes[tone].icon]} aria-hidden="true" />
		{/if}
		<div class="min-w-0 flex-1">{@render children()}</div>
	</div>
{:else}
	<div
		{role}
		{...rest}
		class={['soft:py-8', align === 'center' ? 'text-center' : 'text-left', lines[tone], cls]}
	>
		{@render children()}
	</div>
{/if}
