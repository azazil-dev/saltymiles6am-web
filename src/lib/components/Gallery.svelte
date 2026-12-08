<script lang="ts">
	import { galleryItems, type GalleryItem } from '$lib/data/gallery';

	let selectedItem = $state<GalleryItem | null>(null);

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && selectedItem) {
			selectedItem = null;
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<section id="gallery" class="border-b border-white/20 px-4 py-16 sm:px-6 md:py-24">
	<div class="mx-auto max-w-6xl">
		<div class="mb-10 flex items-center justify-between border-b border-white/20 pb-4">
			<span class="font-mono text-xs tracking-widest text-white/70 uppercase">03 / GALLERY</span>
			<span class="font-mono text-xs tracking-widest text-white/70 uppercase">ARCHIVE</span>
		</div>

		<div class="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
			<h2 class="font-display text-4xl leading-none font-black tracking-tight uppercase sm:text-5xl">
				MILES IN FRAME
			</h2>
			<p class="font-mono text-xs text-white/75">
				Dawn flash, 6AM sweat, and salty faces.
			</p>
		</div>

		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each galleryItems as item, idx}
				<button
					type="button"
					onclick={() => (selectedItem = item)}
					class="group relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden border border-white/25 bg-[#0A0A0A] p-4 text-left transition-colors hover:border-white"
				>
					{#if item.src}
						<img
							src={item.src}
							alt={item.alt}
							loading="lazy"
							class="absolute inset-0 h-full w-full object-cover grayscale transition-transform duration-300 group-hover:scale-105"
						/>
						<div class="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-transparent to-transparent"></div>
					{:else}
						<div class="bg-halftone pointer-events-none absolute inset-0 opacity-25"></div>
					{/if}

					<div class="relative z-10 flex items-center justify-between">
						<span class="border border-white/40 bg-[#0A0A0A]/80 px-2 py-0.5 font-mono text-[10px] tracking-widest uppercase">
							IMG_0{idx + 1}
						</span>
						<span class="font-mono text-[10px] tracking-widest text-white/60 uppercase">
							{item.src ? 'VIEW ↗' : 'PLACEHOLDER'}
						</span>
					</div>

					<div class="relative z-10">
						<p class="font-mono text-xs font-bold tracking-wider text-white uppercase">
							{item.caption}
						</p>
						{#if item.credit}
							<p class="mt-0.5 font-mono text-[10px] text-white/60">
								© {item.credit}
							</p>
						{/if}
					</div>
				</button>
			{/each}
		</div>
	</div>
</section>

<!-- Lightbox modal -->
{#if selectedItem}
	<div
		role="dialog"
		aria-modal="true"
		aria-label={selectedItem.caption}
		class="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/95 p-4 backdrop-blur-sm"
	>
		<div class="relative w-full max-w-2xl border border-white bg-[#0A0A0A] p-6">
			<div class="mb-4 flex items-center justify-between border-b border-white/20 pb-3">
				<span class="font-mono text-xs font-bold tracking-wider uppercase">
					{selectedItem.caption}
				</span>
				<button
					type="button"
					onclick={() => (selectedItem = null)}
					class="border border-white px-3 py-1 font-mono text-xs uppercase hover:bg-white hover:text-[#0A0A0A]"
				>
					ESC / CLOSE
				</button>
			</div>

			{#if selectedItem.src}
				<img
					src={selectedItem.src}
					alt={selectedItem.alt}
					class="max-h-[65vh] w-full object-contain grayscale"
				/>
			{:else}
				<div class="bg-halftone flex aspect-video items-center justify-center border border-white/20 p-8 text-center">
					<div>
						<p class="font-display text-2xl font-black uppercase">PHOTO COMING SOON</p>
						<p class="mt-2 font-mono text-xs text-white/70">{selectedItem.alt}</p>
					</div>
				</div>
			{/if}

			{#if selectedItem.credit}
				<p class="mt-3 font-mono text-[11px] text-white/60">Credit: {selectedItem.credit}</p>
			{/if}
		</div>
	</div>
{/if}
