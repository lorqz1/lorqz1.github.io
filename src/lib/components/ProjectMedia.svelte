<script lang="ts">
	import type { ProjectMedia } from '$lib/content/portfolio';
	import Icon from '$lib/components/Icon.svelte';

	let {
		items,
		projectTitle,
		compact = false
	}: {
		items: readonly ProjectMedia[];
		projectTitle: string;
		compact?: boolean;
	} = $props();

	let dialogEl = $state<HTMLDialogElement | null>(null);
	let activeIndex = $state(0);

	const imageItems = $derived(items.filter((m) => m.type === 'image'));
	const activeItem = $derived(imageItems[activeIndex]);

	const gridClass = $derived(
		items.length === 1
			? 'max-w-2xl'
			: items.length === 2
				? 'grid gap-4 sm:grid-cols-2'
				: 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3'
	);

	const frameHeight = $derived(items.length === 1 ? 'h-[260px] sm:h-[340px]' : 'h-[220px] sm:h-[240px]');

	function openLightbox(src: string) {
		const idx = imageItems.findIndex((m) => m.src === src);
		if (idx < 0 || !dialogEl) return;
		activeIndex = idx;
		dialogEl.showModal();
	}

	function step(delta: number) {
		if (imageItems.length <= 1) return;
		activeIndex = (activeIndex + delta + imageItems.length) % imageItems.length;
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'ArrowRight') step(1);
		if (event.key === 'ArrowLeft') step(-1);
	}
</script>

{#if compact && items.length > 0}
	{@const cover = items[0]}
	<div class="overflow-hidden rounded-xl border border-border bg-media">
		{#if cover.type === 'image'}
			<button
				type="button"
				onclick={() => openLightbox(cover.src)}
				aria-label={`Preview ${projectTitle} media`}
				class="group relative block aspect-[16/10] w-full overflow-hidden bg-media text-left"
			>
				<img
					src={cover.src}
					alt={cover.caption}
					loading="lazy"
					class="h-full w-full object-contain motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:scale-[1.02]"
				/>
				<span
					class="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md bg-black/80 px-2.5 py-1 font-mono text-[11px] text-white"
				>
					<Icon name="expand" class="h-3 w-3" />
					<span>{items.length > 1 ? `${items.length} media` : 'Preview'}</span>
				</span>
			</button>
		{:else}
			<video
				src={cover.src}
				poster={cover.poster}
				controls
				preload="metadata"
				playsinline
				class="aspect-[16/10] w-full bg-media object-contain"
			>
				<track kind="captions" label={cover.caption} />
			</video>
		{/if}
	</div>
{:else}
	<div class={gridClass}>
		{#each items as item (item.src)}
			<figure class="flex flex-col overflow-hidden rounded-xl border border-border bg-canvas">
				{#if item.type === 'image'}
					<button
						type="button"
						onclick={() => openLightbox(item.src)}
						aria-label={`Zoom ${item.caption}`}
						class={`group relative block w-full bg-media ${frameHeight}`}
					>
						<img
							src={item.src}
							alt={item.caption}
							loading="lazy"
							class="h-full w-full object-contain motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:scale-[1.015]"
						/>
						<span
							class="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md bg-black/80 px-2.5 py-1 font-mono text-[11px] text-white"
						>
							<Icon name="expand" class="h-3 w-3" />
							<span>Zoom</span>
						</span>
					</button>
				{:else}
					<video
						src={item.src}
						poster={item.poster}
						controls
						preload="metadata"
						playsinline
						class={`w-full bg-media object-contain ${frameHeight}`}
					>
						<track kind="captions" label={item.caption} />
					</video>
				{/if}
				<figcaption class="flex-1 border-t border-border bg-surface-alt/60 px-3.5 py-2.5 text-xs leading-relaxed text-ink-muted">
					{item.caption}
				</figcaption>
			</figure>
		{/each}
	</div>
{/if}

<dialog
	bind:this={dialogEl}
	onkeydown={handleKeydown}
	onclick={(e) => {
		if (e.target === dialogEl) dialogEl?.close();
	}}
	aria-label={`${projectTitle} media viewer`}
	class="media-lightbox m-auto max-h-[90dvh] w-[min(92vw,920px)] overflow-hidden rounded-2xl border border-border bg-surface p-0 text-ink shadow-2xl"
>
	{#if activeItem}
		<div class="flex items-center justify-between border-b border-border px-4 py-3">
			<span class="font-display text-sm font-bold text-ink">{projectTitle}</span>
			<button
				type="button"
				onclick={() => dialogEl?.close()}
				aria-label="Close media viewer"
				class="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-control bg-canvas text-ink hover:bg-surface-alt sm:h-9 sm:w-9"
			>
				<Icon name="x" class="h-4 w-4" />
			</button>
		</div>

		<div class="relative flex items-center justify-center bg-media p-3 sm:p-5">
			<img
				src={activeItem.src}
				alt={activeItem.caption}
				class="max-h-[68dvh] w-auto max-w-full rounded-lg object-contain"
			/>
		</div>

		<div class="flex items-center justify-between gap-4 border-t border-border px-4 py-3 text-xs text-ink-muted">
			<span>{activeItem.caption}</span>
			{#if imageItems.length > 1}
				<div class="flex shrink-0 items-center gap-1.5">
					<button
						type="button"
						onclick={() => step(-1)}
						aria-label="Previous image"
						class="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-control bg-canvas text-ink hover:bg-surface-alt sm:h-9 sm:w-9"
					>
						<Icon name="chevron-left" class="h-4 w-4" />
					</button>
					<span class="px-1 font-mono tabular-nums">
						{activeIndex + 1}/{imageItems.length}
					</span>
					<button
						type="button"
						onclick={() => step(1)}
						aria-label="Next image"
						class="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-control bg-canvas text-ink hover:bg-surface-alt sm:h-9 sm:w-9"
					>
						<Icon name="chevron-right" class="h-4 w-4" />
					</button>
				</div>
			{/if}
		</div>
	{/if}
</dialog>
