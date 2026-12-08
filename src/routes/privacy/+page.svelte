<script lang="ts">
	import { siteConfig } from '$lib/data/site';
</script>

<svelte:head>
	<title>Privacy Policy — {siteConfig.name}</title>
	<meta name="description" content="Privacy Policy for the official saltymiles6am run club website." />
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
			Privacy Policy
		</h1>
		<p class="mt-2 font-mono text-xs text-white/60 uppercase">
			Last updated: {siteConfig.legalUpdatedAt}
		</p>
	</header>

	<div class="mt-8 space-y-6 text-sm leading-relaxed text-white/90 sm:text-base">
		<section>
			<h2 class="font-display text-xl font-black uppercase">1. Information We Collect</h2>
			<p class="mt-2">
				The <strong>{siteConfig.name}</strong> website is static and informational. We do not
				provide registration forms, user accounts, or third-party tracking cookies on this site.
			</p>
		</section>

		<section>
			<h2 class="font-display text-xl font-black uppercase">2. Cookie-Free Analytics</h2>
			<p class="mt-2">
				We may use lightweight, cookie-free web analytics (such as Vercel Web Analytics) to
				understand aggregate, anonymous page visits and call-to-action (CTA) clicks.
			</p>
		</section>

		<section>
			<h2 class="font-display text-xl font-black uppercase">3. Third-Party Links</h2>
			<p class="mt-2">
				This site contains outbound links to third-party platforms such as Strava, Instagram, and
				WhatsApp. When you click those links, the privacy policies of those respective platforms
				apply.
			</p>
		</section>

		<section>
			<h2 class="font-display text-xl font-black uppercase">4. Data Protection & Contact</h2>
			<p class="mt-2">
				Data practices on this site align with Indonesia's Personal Data Protection Law (UU No. 27
				Tahun 2022). If you have any privacy questions, please reach out to our community admin via{' '}
				<a
					href={siteConfig.links.whatsappBusiness}
					target="_blank"
					rel="noopener noreferrer"
					class="underline"
				>
					WhatsApp Admin
				</a>.
			</p>
		</section>
	</div>
</article>
