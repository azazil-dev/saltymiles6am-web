<script lang="ts">
	import Hero from '$lib/components/Hero.svelte';
	import Marquee from '$lib/components/Marquee.svelte';
	import About from '$lib/components/About.svelte';
	import RunSchedule from '$lib/components/RunSchedule.svelte';
	import Gallery from '$lib/components/Gallery.svelte';
	import JoinCta from '$lib/components/JoinCta.svelte';
	import { siteConfig } from '$lib/data/site';
</script>

<svelte:head>
	<title>{siteConfig.name} — {siteConfig.tagline}</title>
	<meta name="description" content={siteConfig.description} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={`${siteConfig.name} — ${siteConfig.tagline}`} />
	<meta property="og:description" content={siteConfig.description} />
	<meta property="og:url" content={siteConfig.url} />
	<meta property="og:image" content={`${siteConfig.url}/og-image.svg`} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={`${siteConfig.name} — ${siteConfig.tagline}`} />
	<meta name="twitter:description" content={siteConfig.description} />
	<meta name="twitter:image" content={`${siteConfig.url}/og-image.svg`} />
</svelte:head>

<Hero />
<Marquee />
<About />
<Marquee reverse={true} />
<RunSchedule />
<Gallery />
<JoinCta />
