<script lang="ts">
	import { siteConfig } from '$lib/data/site';
</script>

<section id="join" class="bg-grain border-b border-white/20 px-4 py-20 sm:px-6 md:py-28">
	<div class="mx-auto max-w-4xl text-center">
		<span class="inline-block border border-white/40 px-3 py-1 font-mono text-xs tracking-widest uppercase">
			04 / JOIN THE CLUB
		</span>

		<h2
			class="mt-6 font-display text-4xl leading-[0.95] font-black tracking-tight uppercase sm:text-6xl"
		>
			JOIN THE RUN. BRING THE ENERGY. STAY SALTY.
		</h2>

		<p class="mx-auto mt-5 max-w-xl font-mono text-sm leading-relaxed text-white/85">
			Join our Strava Club for weekly routes & schedules, and follow us on Instagram for meeting
			point drops every week.
		</p>

		<div class="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
			<a
				href={siteConfig.links.strava}
				target="_blank"
				rel="noopener noreferrer"
				class="w-full border-2 border-white bg-white px-8 py-4 font-mono text-sm font-bold tracking-wider text-[#0A0A0A] uppercase transition-colors hover:bg-transparent hover:text-white sm:w-auto"
			>
				Join Strava Club ↗
			</a>
			<a
				href={siteConfig.links.instagram}
				target="_blank"
				rel="noopener noreferrer"
				class="w-full border-2 border-white px-8 py-4 font-mono text-sm font-bold tracking-wider text-white uppercase transition-colors hover:bg-white hover:text-[#0A0A0A] sm:w-auto"
			>
				Follow {siteConfig.links.instagramHandle}
			</a>
		</div>

		<div class="mt-6">
			<a
				href={siteConfig.links.whatsappBusiness}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center gap-2 border-b border-white/50 pb-1 font-mono text-xs tracking-wider text-white/85 uppercase transition-colors hover:border-white hover:text-white"
			>
				Partnerships & Business (WhatsApp Admin) ↗
			</a>
		</div>
	</div>
</section>
