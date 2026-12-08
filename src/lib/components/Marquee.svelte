<script lang="ts">
	import { siteConfig } from '$lib/data/site';

	interface Props {
		text?: string;
		reverse?: boolean;
	}

	let { text = siteConfig.tickerText, reverse = false }: Props = $props();
</script>

<div
	class="overflow-hidden border-b border-white/20 bg-white py-2.5 text-[#0A0A0A] select-none"
	aria-hidden="true"
>
	<div
		class="animate-marquee font-mono text-xs font-bold tracking-widest uppercase sm:text-sm"
		style={reverse ? 'animation-direction: reverse;' : ''}
	>
		<span class="pr-4">{text.repeat(6)}</span>
		<span class="pr-4">{text.repeat(6)}</span>
	</div>
</div>
