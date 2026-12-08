<script lang="ts">
	import { siteConfig } from '$lib/data/site';

	let scrolled = $state(false);
	let mobileOpen = $state(false);

	$effect(() => {
		const onScroll = () => {
			scrolled = window.scrollY > 24;
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	function closeMenu() {
		mobileOpen = false;
	}
</script>

<header
	class="fixed top-0 right-0 left-0 z-50 transition-colors duration-200 {scrolled || mobileOpen
		? 'border-b border-white/20 bg-[#0A0A0A]/95 backdrop-blur-sm'
		: 'bg-transparent'}"
>
	<nav
		aria-label="Main navigation"
		class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6"
	>
		<a
			href="/"
			class="font-mono text-base font-bold tracking-tight text-white lowercase transition-opacity hover:opacity-80 sm:text-lg"
			onclick={closeMenu}
		>
			{siteConfig.name}
		</a>

		<!-- Desktop links -->
		<div class="hidden items-center gap-7 md:flex">
			{#each siteConfig.nav as item}
				<a
					href={item.href}
					class="font-mono text-xs tracking-widest text-white/80 uppercase transition-colors hover:text-white"
				>
					{item.label}
				</a>
			{/each}
			<a
				href={siteConfig.links.strava}
				target="_blank"
				rel="noopener noreferrer"
				class="border border-white bg-white px-4 py-2 font-mono text-xs font-bold tracking-wider text-[#0A0A0A] uppercase transition-colors hover:bg-transparent hover:text-white"
			>
				Join the Run
			</a>
		</div>

		<!-- Mobile hamburger -->
		<button
			type="button"
			class="inline-flex items-center justify-center border border-white/40 px-3 py-1.5 font-mono text-xs tracking-widest text-white uppercase md:hidden"
			aria-expanded={mobileOpen}
			aria-controls="mobile-menu"
			onclick={() => (mobileOpen = !mobileOpen)}
		>
			{mobileOpen ? 'CLOSE' : 'MENU'}
		</button>
	</nav>

	<!-- Mobile fullscreen poster menu -->
	{#if mobileOpen}
		<div
			id="mobile-menu"
			class="bg-grain fixed inset-0 top-[61px] z-40 flex flex-col justify-between border-t border-white/20 bg-[#0A0A0A] p-6 md:hidden"
		>
			<div class="flex flex-col gap-5 pt-6">
				{#each siteConfig.nav as item, idx}
					<a
						href={item.href}
						onclick={closeMenu}
						class="flex items-baseline justify-between border-b border-white/15 pb-4 font-display text-4xl font-black tracking-tight text-white uppercase"
					>
						<span>{item.label}</span>
						<span class="font-mono text-xs text-white/60">0{idx + 1}</span>
					</a>
				{/each}
			</div>

			<div class="flex flex-col gap-3 pb-6">
				<a
					href={siteConfig.links.strava}
					target="_blank"
					rel="noopener noreferrer"
					class="w-full border border-white bg-white py-3.5 text-center font-mono text-sm font-bold tracking-wider text-[#0A0A0A] uppercase"
				>
					Join Strava Club
				</a>
				<a
					href={siteConfig.links.instagram}
					target="_blank"
					rel="noopener noreferrer"
					class="w-full border border-white/50 py-3.5 text-center font-mono text-sm tracking-wider text-white uppercase"
				>
					{siteConfig.links.instagramHandle} on Instagram
				</a>
			</div>
		</div>
	{/if}
</header>
