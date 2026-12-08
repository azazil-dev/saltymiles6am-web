<script lang="ts">
	import { page } from '$app/state';
</script>

<section class="bg-grain flex min-h-[75vh] flex-col items-center justify-center px-4 text-center">
	<span class="border border-white/40 px-3 py-1 font-mono text-xs tracking-widest uppercase">
		ERROR {page.status}
	</span>
	<h1 class="mt-6 font-display text-6xl font-black tracking-tight uppercase sm:text-8xl">
		SALTY & LOST
	</h1>
	<p class="mt-4 max-w-md font-mono text-sm text-white/75">
		The page you are looking for does not exist. Head back to the main meeting point.
	</p>
	<a
		href="/"
		class="mt-8 border-2 border-white bg-white px-7 py-3.5 font-mono text-xs font-bold tracking-wider text-[#0A0A0A] uppercase transition-colors hover:bg-transparent hover:text-white"
	>
		Back to Home
	</a>
</section>
