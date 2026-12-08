<script lang="ts">
	import '../app.css';
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import AudioPlayer from '$lib/components/AudioPlayer.svelte';

	let { children } = $props();
</script>

<div class="flex min-h-screen flex-col bg-[#0A0A0A] text-white">
	<Navbar />
	<main class="flex-1">
		{@render children()}
	</main>
	<Footer />
	<AudioPlayer />
</div>
