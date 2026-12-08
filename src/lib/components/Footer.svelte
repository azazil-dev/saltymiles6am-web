<script lang="ts">
	import { siteConfig } from '$lib/data/site';
</script>

<footer class="bg-[#0A0A0A] px-4 py-12 text-white sm:px-6">
	<div class="mx-auto max-w-6xl">
		<div class="grid gap-8 border-b border-white/20 pb-10 md:grid-cols-3">
			<div>
				<p class="font-mono text-lg font-bold lowercase">{siteConfig.name}</p>
				<p class="mt-2 font-mono text-xs tracking-wider text-white/75 uppercase">
					{siteConfig.tagline}
				</p>
				<p class="mt-1 text-xs text-white/65">{siteConfig.subtagline}</p>
			</div>

			<div class="flex flex-col gap-2 font-mono text-xs tracking-wider uppercase">
				<span class="mb-1 text-white/50">Social & Community</span>
				<a
					href={siteConfig.links.strava}
					target="_blank"
					rel="noopener noreferrer"
					class="hover:underline"
				>
					Strava Club ↗
				</a>
				<a
					href={siteConfig.links.instagram}
					target="_blank"
					rel="noopener noreferrer"
					class="hover:underline"
				>
					Instagram ({siteConfig.links.instagramHandle}) ↗
				</a>
				{#if siteConfig.links.tiktok}
					<a
						href={siteConfig.links.tiktok}
						target="_blank"
						rel="noopener noreferrer"
						class="hover:underline"
					>
						TikTok ↗
					</a>
				{/if}
				<a
					href={siteConfig.links.whatsappBusiness}
					target="_blank"
					rel="noopener noreferrer"
					class="hover:underline"
				>
					Partnerships & Business (WhatsApp) ↗
				</a>
			</div>

			<div class="flex flex-col gap-2 font-mono text-xs tracking-wider uppercase">
				<span class="mb-1 text-white/50">Legal</span>
				<a href="/privacy" class="hover:underline">Privacy Policy</a>
				<a href="/terms" class="hover:underline">Terms & Conditions</a>
			</div>
		</div>

		<div
			class="mt-6 flex flex-col items-start justify-between gap-2 font-mono text-[11px] tracking-wider text-white/60 uppercase sm:flex-row sm:items-center"
		>
			<span>© {new Date().getFullYear()} {siteConfig.name}</span>
			<span>amphibia on the move</span>
		</div>
	</div>
</footer>
