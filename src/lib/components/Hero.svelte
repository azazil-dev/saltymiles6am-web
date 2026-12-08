<script lang="ts">
	import { siteConfig } from '$lib/data/site';
</script>

<section
	class="bg-grain relative flex min-h-[92svh] flex-col justify-between overflow-hidden border-b border-white/20 px-4 pt-28 pb-12 sm:px-6 md:pt-36 md:pb-16"
>
	<!-- Subtle halftone poster backdrop -->
	<div class="bg-halftone pointer-events-none absolute inset-0 opacity-30"></div>

	<div class="relative z-10 mx-auto w-full max-w-6xl">
		<div class="mb-6 flex flex-wrap items-center gap-3">
			<span class="border border-white/40 px-2.5 py-1 font-mono text-[11px] tracking-widest uppercase">
				06:00 WIB · RUN CLUB
			</span>
			<span class="border border-white/40 px-2.5 py-1 font-mono text-[11px] tracking-widest uppercase">
				NO EGO · JUST ELEVATION
			</span>
		</div>

		<h1
			class="font-display text-[clamp(3.25rem,11vw,8.5rem)] leading-[0.88] font-black tracking-tighter text-white uppercase"
		>
			{siteConfig.tagline}
		</h1>

		<p class="mt-6 max-w-xl font-mono text-sm leading-relaxed text-white/90 sm:text-base">
			{siteConfig.subtagline}
		</p>

		<div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
			<a
				href={siteConfig.links.strava}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center justify-center border-2 border-white bg-white px-7 py-4 font-mono text-sm font-bold tracking-wider text-[#0A0A0A] uppercase transition-colors hover:bg-transparent hover:text-white"
			>
				Join Strava Club ↗
			</a>
			<a
				href={siteConfig.links.instagram}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center justify-center border-2 border-white/60 px-7 py-4 font-mono text-sm font-bold tracking-wider text-white uppercase transition-colors hover:border-white hover:bg-white hover:text-[#0A0A0A]"
			>
				{siteConfig.links.instagramHandle} on Instagram
			</a>
		</div>
	</div>

	<!-- Bottom poster metadata -->
	<div
		class="relative z-10 mx-auto mt-12 flex w-full max-w-6xl items-center justify-between border-t border-white/20 pt-4 font-mono text-[11px] tracking-widest text-white/70 uppercase"
	>
		<span>{siteConfig.name}</span>
		<span>SCROLL ↓</span>
	</div>
</section>
