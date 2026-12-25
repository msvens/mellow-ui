<script module lang="ts">
	import type { Snippet } from 'svelte';

	/**
	 * `flip`: cards stand on edge around the ring, like pages in a Rolodex, and turn over as they
	 * pass the front. `full`: cards face outward, so the front one is seen whole.
	 */
	export type CarouselVariant = 'flip' | 'full';

	export interface CarouselLabels {
		/** The carousel's accessible name. */
		name: string;
		/** The button that starts the rotation. */
		start: string;
		/** The button that pauses it. */
		pause: string;
	}

	export interface CarouselProps<T, K extends string | number> {
		/** One card each. */
		items: T[];
		/** A key that stays with the item. `current` is one of these. */
		getKey: (item: T) => K;
		/**
		 * What is on a card, given the item and the card's width and height in pixels. It is drawn on both sides
		 * of the card, so use `href` rather than links or buttons in here.
		 */
		card: Snippet<[T, width: number, height: number]>;
		/** Makes the whole card a link. */
		href?: (item: T) => string;
		/** Shown instead of the carousel when there are no items. */
		empty: string | Snippet;
		variant?: CarouselVariant;
		/** Width by height of the cards, such as `4 / 5` or `0.8`. Square when left out. */
		aspectRatio?: number | string;
		/** Height of the cards in pixels. */
		cardSize?: number;
		/**
		 * Height of the cards in pixels on phones.
		 * @default 120 for `flip`, 190 for `full`, at most `cardSize`
		 */
		phoneCardSize?: number;
		/**
		 * The most cards in the ring at once. A longer list passes through them. When left out, `full`
		 * fits more cards in if they are narrow, so that the ring stays as wide.
		 */
		maxCards?: number;
		/** Cards passing the front per second when left alone. 0 stands still. */
		speed?: number;
		/** Key of the item in front. Bind it to remember the position, or set it to turn the ring. */
		current?: K;
		/** Accessible names, for another language. */
		labels?: CarouselLabels;
		/** For the carousel, e.g. its margin. */
		class?: string;
	}
</script>

<script lang="ts" generics="T, K extends string | number">
	import { tick, untrack } from 'svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import { Pause, Play } from 'svelte-hero-icons';
	import { spin } from '../attachments/spin.js';
	import IconButton from './IconButton.svelte';
	import {
		approach,
		fittingCards,
		parseRatio,
		ringRadius,
		slotItem,
		stepAngle,
		wrapIndex
	} from './ring.js';

	// The look of each variant, tuned by eye.
	const LOOK = {
		flip: { size: 260, phoneSize: 120, cards: 24, phoneCards: 24, speed: 0.4 },
		full: { size: 260, phoneSize: 190, cards: 14, phoneCards: 10, speed: 0.25 }
	};
	/** `flip`: ring radius, as a multiple of the card height. */
	const FLIP_RADIUS = 1.2;
	/** `full`: pixels between cards. */
	const FULL_GAP = 16;
	/** Degrees the ring leans; negative looks down on it. */
	const TILT = -4;
	const LEAN = Math.sin((TILT * Math.PI) / 180);
	/** `flip`: which card, in degrees from the front, the keyboard works on. The card right at the
	 * front is edge-on, so a focus ring there would be invisible. */
	const FLIP_FOCUS_ANGLE = 40;
	/** How fast a flick settles back into the drift, in ms. */
	const MOMENTUM_TAU = 700;
	/** How fast a step lands, in ms. */
	const STEP_TAU = 120;
	/** Cards per second: caps a flick, so cards never blur past. */
	const MAX_SPEED = 25;
	/** A frame after a stall (a busy or hidden tab) must not make the ring jump. */
	const MAX_FRAME = 50;

	let {
		items,
		getKey,
		card,
		href,
		empty,
		variant = 'flip',
		aspectRatio = 1,
		cardSize = LOOK[variant].size,
		phoneCardSize = Math.min(cardSize, LOOK[variant].phoneSize),
		maxCards,
		speed = LOOK[variant].speed,
		current = $bindable(),
		labels = { name: 'Carousel', start: 'Start rotation', pause: 'Pause rotation' },
		class: cls = ''
	}: CarouselProps<T, K> = $props();

	const reducedMotion = new MediaQuery('prefers-reduced-motion: reduce');
	// Below `md`, or a phone held sideways: that is wider, but very low.
	const phone = new MediaQuery('(max-width: 767.98px), (max-height: 499.98px)');

	let flip = $derived(variant === 'flip');
	let cardHeight = $derived(phone.current ? phoneCardSize : cardSize);
	let cardWidth = $derived(cardHeight * parseRatio(aspectRatio));
	let most = $derived.by(() => {
		if (maxCards !== undefined) return maxCards;
		const cards = LOOK[variant][phone.current ? 'phoneCards' : 'cards'];
		return flip ? cards : fittingCards(cardWidth, cardHeight, FULL_GAP, cards);
	});
	// No duplicates: a short list gets fewer cards.
	let slots = $derived(Math.max(1, Math.min(most, items.length)));
	let radius = $derived(flip ? cardHeight * FLIP_RADIUS : ringRadius(cardWidth, FULL_GAP, slots));
	/** Viewing distance in pixels: smaller exaggerates the depth. */
	let perspective = $derived(flip ? cardHeight * 11 : 1100);

	// `full` pushes the ring back by its radius, so the front card is at its real size, and lifts
	// it so that leaning doesn't move that card off centre. `flip` has its clearest cards at the
	// sides, level with the ring's middle, so it stays put.
	let offset = $derived(flip ? { y: 0, z: 0 } : { y: radius * LEAN, z: -radius });

	let height = $derived.by(() => {
		// How far a card reaches from the middle, at a point `z` in front of the ring's centre.
		const reach = (z: number) =>
			((Math.abs(z * LEAN - offset.y) + cardHeight / 2) * perspective) /
			(perspective - z - offset.z);
		const edge = flip ? radius + cardWidth / 2 : radius;
		return 2 * Math.max(reach(edge), reach(-edge)) + cardHeight * 0.15;
	});

	/** Items between the front and the card that takes keyboard focus. */
	let focusOffset = $derived(flip ? Math.round(FLIP_FOCUS_ANGLE / stepAngle(slots)) : 0);

	const indexOf = (key: K | undefined) =>
		key === undefined ? -1 : items.findIndex((item) => getKey(item) === key);

	let paused = $state(false);
	let keyboardFocus = $state(false);
	let visible = $state(false);
	/** The item facing the viewer. The only per-card state: cards re-render when it changes. */
	let front = $state(untrack(() => Math.max(0, indexOf(current))));

	let cards = $derived(
		items.length === 0
			? []
			: Array.from({ length: slots }, (_, slot) => {
					const index = slotItem(slot, front, slots);
					return { slot, index, item: items[wrapIndex(index, items.length)] };
				})
	);

	let canDrift = $derived(speed !== 0 && !reducedMotion.current);
	let restingSpeed = $derived(canDrift && !paused && !keyboardFocus ? speed : 0);

	// The motion itself is deliberately not reactive: it changes every frame and is written
	// straight to the ring's transform.
	let position = untrack(() => front);
	let velocity = 0; // cards per second
	let goal: number | undefined; // set by the arrow keys and by `current`
	let dragging = false;
	let frame: number | undefined;
	let lastTime: number | undefined;

	let root = $state<HTMLElement>();
	let ring = $state<HTMLElement>();

	function setFront(index: number) {
		front = index;
		current = getKey(items[wrapIndex(index, items.length)]);
	}

	function paint() {
		if (ring) ring.style.transform = `rotateY(${-position * stepAngle(slots)}deg)`;
		const nearest = Math.round(position);
		if (nearest !== front && items.length > 0) setFront(nearest);
	}

	function tickFrame(time: number) {
		frame = undefined;
		const dt = Math.min(MAX_FRAME, time - (lastTime ?? time));
		lastTime = time;

		if (goal !== undefined) {
			position = approach(position, goal, dt, STEP_TAU);
			velocity = 0;
			if (Math.abs(goal - position) < 0.002) {
				position = goal;
				goal = undefined;
			}
		} else if (!dragging) {
			velocity = approach(velocity, restingSpeed, dt, MOMENTUM_TAU);
			if (restingSpeed === 0 && Math.abs(velocity) < 0.01) velocity = 0;
			position += (velocity * dt) / 1000;
		}
		paint();

		// Nothing left to animate: stop, rather than burn battery on identical frames.
		if (goal !== undefined || (!dragging && (velocity !== 0 || restingSpeed !== 0))) wake();
		else lastTime = undefined;
	}

	function wake() {
		if (visible && frame === undefined) frame = requestAnimationFrame(tickFrame);
	}

	function goTo(target: number) {
		if (reducedMotion.current) {
			position = target;
			goal = undefined;
			paint();
		} else {
			goal = target;
			wake();
		}
	}

	let shownItems: T[] | undefined;

	// Follows `current` when the app sets it, and keeps the same item in front when the list changes.
	$effect(() => {
		const wanted = current;
		const list = items;
		untrack(() => {
			const listChanged = shownItems !== list;
			shownItems = list;
			if (list.length === 0) return;

			const index = indexOf(wanted);
			if (index === -1) return setFront(front);
			const by = index - wrapIndex(front, list.length);
			if (by === 0) return;
			if (listChanged) {
				position += by;
				if (goal !== undefined) goal += by;
				front += by;
				paint();
			} else {
				// The short way round.
				goTo(front + by - list.length * Math.round(by / list.length));
			}
		});
	});

	$effect(() => {
		void restingSpeed; // a change of pause or focus restarts a ring at rest
		if (!visible) return;
		wake();
		return () => {
			if (frame !== undefined) cancelAnimationFrame(frame);
			frame = lastTime = undefined;
		};
	});

	$effect(() => {
		void slots; // the same position is another angle in a ring of another size
		void ring;
		untrack(paint);
	});

	function watchVisibility(node: HTMLElement) {
		const observer = new IntersectionObserver((entries) => {
			visible = entries[entries.length - 1].isIntersecting;
		});
		observer.observe(node);
		return () => {
			observer.disconnect();
			visible = false;
		};
	}

	/** Cards per pixel of drag, so that the cards follow the finger. */
	const perPixel = () => (flip ? slots / (2 * Math.PI * radius) : 1 / (cardWidth + FULL_GAP));

	const drag = spin({
		onStart: () => {
			dragging = true;
			goal = undefined;
		},
		onMove: (dx) => {
			position -= dx * perPixel();
			paint();
		},
		onEnd: (pixelsPerMs) => {
			dragging = false;
			const flick = reducedMotion.current ? 0 : -pixelsPerMs * perPixel() * 1000;
			velocity = Math.min(MAX_SPEED, Math.max(-MAX_SPEED, flick));
			wake();
		}
	});

	async function step(by: number) {
		const target = Math.round(goal ?? position) + by;
		goTo(target);
		// A focused card would otherwise travel out of sight with its focus ring.
		if (keyboardFocus) {
			await tick();
			root
				?.querySelector<HTMLElement>(`[data-slot="${wrapIndex(target + focusOffset, slots)}"]`)
				?.focus({ preventScroll: true });
			// Set here too: whether a scripted focus counts as `:focus-visible` is the browser's guess.
			keyboardFocus = true;
		}
	}

	// An attachment for the same reason as `spin`: the section itself isn't interactive.
	function keyboard(node: HTMLElement) {
		const keydown = (event: KeyboardEvent) => {
			if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
			if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
			event.preventDefault();
			void step(event.key === 'ArrowRight' ? 1 : -1);
		};
		const focusin = (event: FocusEvent) => {
			const el = event.target as HTMLElement;
			keyboardFocus = el.dataset.slot !== undefined && el.matches(':focus-visible');
		};
		const focusout = () => {
			// Not at once: it also fires while Svelte removes a focused card, when state can't change.
			queueMicrotask(() => {
				const focused = document.activeElement as HTMLElement | null;
				if (focused?.dataset.slot === undefined || !node.contains(focused)) keyboardFocus = false;
			});
		};
		node.addEventListener('keydown', keydown);
		node.addEventListener('focusin', focusin);
		node.addEventListener('focusout', focusout);
		return () => {
			node.removeEventListener('keydown', keydown);
			node.removeEventListener('focusin', focusin);
			node.removeEventListener('focusout', focusout);
		};
	}
</script>

{#if items.length === 0}
	{#if typeof empty === 'string'}
		<p class={['soft:py-8 soft:text-center soft:text-fg-muted', cls]}>{empty}</p>
	{:else}
		{@render empty()}
	{/if}
{:else}
	<section
		bind:this={root}
		aria-label={labels.name}
		aria-roledescription="carousel"
		class={['w-full', cls]}
		{@attach keyboard}
		{@attach watchVisibility}
	>
		<!-- `overflow-clip`, not hidden: a hidden box can still be scrolled by focusing a card. -->
		<div
			class="relative w-full cursor-grab overflow-clip select-none active:cursor-grabbing"
			style:height="{height}px"
			style:perspective="{perspective}px"
			{@attach drag}
		>
			<div
				class="absolute top-1/2 left-1/2 transform-3d"
				style:transform="translateY({offset.y}px) translateZ({offset.z}px) rotateX({TILT}deg)"
			>
				<div bind:this={ring} class="will-change-transform transform-3d">
					{#each cards as { slot, index, item } (slot)}
						{@const url = href?.(item)}
						<!-- Without a link it still takes focus, so that the arrow keys have a place to work. -->
						<svelte:element
							this={url === undefined ? 'div' : 'a'}
							href={url}
							role={url === undefined ? 'group' : undefined}
							data-slot={slot}
							tabindex={index === front + focusOffset ? 0 : -1}
							class="absolute block rounded-(--ui-radius-card) transform-3d focus-visible:outline-[length:calc(var(--ui-focus-width)+1px)] focus-visible:outline-offset-[calc(var(--ui-focus-offset)+2px)] focus-visible:outline-(--ui-focus-color)"
							style:width="{cardWidth}px"
							style:height="{cardHeight}px"
							style:left="{-cardWidth / 2}px"
							style:top="{-cardHeight / 2}px"
							style:transform="rotateY({slot * stepAngle(slots)}deg) translateZ({radius}px){flip
								? ' rotateY(90deg)'
								: ''}"
						>
							<div
								class="absolute inset-0 overflow-hidden rounded-(--ui-radius-card) backface-hidden"
							>
								{@render card(item, cardWidth, cardHeight)}
							</div>
							<!-- Turning the second side round keeps it unmirrored. In `full` it is only seen
							     across the ring, and is dimmed to stay in the background. -->
							<div
								aria-hidden="true"
								class={[
									'absolute inset-0 rotate-y-180 overflow-hidden rounded-(--ui-radius-card) backface-hidden',
									!flip && 'brightness-50'
								]}
							>
								{@render card(item, cardWidth, cardHeight)}
							</div>
						</svelte:element>
					{/each}
				</div>
			</div>
		</div>

		{#if canDrift}
			<div class="mt-2 flex justify-center">
				<IconButton
					icon={paused ? Play : Pause}
					title={paused ? labels.start : labels.pause}
					onclick={() => (paused = !paused)}
				/>
			</div>
		{/if}
	</section>
{/if}
