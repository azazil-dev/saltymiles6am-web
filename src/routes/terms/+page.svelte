<script lang="ts">
	import { siteConfig } from '$lib/data/site';
</script>

<svelte:head>
	<title>Terms & Conditions — {siteConfig.name}</title>
	<meta name="description" content="Terms and Conditions for using the saltymiles6am website and joining community runs." />
</svelte:head>

<article class="mx-auto max-w-3xl px-4 pt-32 pb-20 sm:px-6">
	<a
		href="/"
		class="inline-block border border-white/40 px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors hover:border-white hover:bg-white hover:text-[#0A0A0A]"
	>
		← Back to home
	</a>

	<header class="mt-8 border-b border-white/20 pb-6">
		<h1 class="font-display text-4xl font-black tracking-tight uppercase sm:text-5xl">
			Terms & Conditions
		</h1>
		<p class="mt-2 font-mono text-xs text-white/60 uppercase">
			Last updated: {siteConfig.legalUpdatedAt}
		</p>
	</header>

	<div class="mt-8 space-y-6 text-sm leading-relaxed text-white/90 sm:text-base">
		<section>
			<h2 class="font-display text-xl font-black uppercase">1. Use of Website</h2>
			<p class="mt-2">
				By accessing <strong>{siteConfig.name}</strong>, you agree to use the schedule information
				and community links responsibly and lawfully.
			</p>
		</section>

		<section>
			<h2 class="font-display text-xl font-black uppercase">2. Content & Photo Copyright</h2>
			<p class="mt-2">
				All visual assets, copy, logos, and community photos on this site belong to{' '}
				{siteConfig.name} or the credited photographers. Commercial reuse without prior written
				permission is prohibited.
			</p>
		</section>

		<section>
			<h2 class="font-display text-xl font-black uppercase">3. Assumption of Risk</h2>
			<p class="mt-2">
				{siteConfig.name} group runs are open community sessions. Every participant acknowledges
				that running carries inherent physical risks, takes full responsibility for their own
				health and fitness, and agrees to follow traffic laws during runs.
			</p>
		</section>

		<section>
			<h2 class="font-display text-xl font-black uppercase">4. Changes & Governing Law</h2>
			<p class="mt-2">
				We reserve the right to update schedules, links, or these terms at any time without prior
				notice. These terms are governed by the laws of the Republic of Indonesia.
			</p>
		</section>
	</div>
</article>
