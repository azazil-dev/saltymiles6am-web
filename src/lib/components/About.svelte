<script lang="ts">
	const pillars = [
		{
			code: '01',
			title: 'Chasing Elevation',
			desc: 'Every climb is a leap. It is never about the fastest pace—it is about how far we dare to rise together.'
		},
		{
			code: '02',
			title: '6AM Club',
			desc: 'Up at 5, running at 6, sore by 7. Worth it. Empty streets, crisp air, and unfiltered morning energy.'
		},
		{
			code: '03',
			title: 'Rave Energy',
			desc: 'Not a stiff running club. This is a rave that happens to wear running shoes—come for the sweat, leave with stories.'
		}
	];
</script>

<section id="about" class="border-b border-white/20 px-4 py-16 sm:px-6 md:py-24">
	<div class="mx-auto max-w-6xl">
		<div class="mb-10 flex items-center justify-between border-b border-white/20 pb-4">
			<span class="font-mono text-xs tracking-widest text-white/70 uppercase">01 / MANIFESTO</span>
			<span class="font-mono text-xs tracking-widest text-white/70 uppercase">AMPHIBIA</span>
		</div>

		<div class="grid gap-10 md:grid-cols-12 md:items-start">
			<div class="md:col-span-7">
				<h2 class="font-display text-4xl leading-none font-black tracking-tight uppercase sm:text-5xl">
					EASY PACE, HEAVY SALTY VIBES.
				</h2>
			</div>
			<div class="space-y-4 font-body text-base leading-relaxed text-white/90 md:col-span-5">
				<p>
					<strong>saltymiles6am</strong> was born from one simple idea: morning runs should never feel
					like an exam. We are urban amphibia gathering at 6AM to chase elevation, empty the tank,
					and celebrate the morning before the city wakes up.
				</p>
				<p>
					No pace requirements, no ego. Just lace up, show up early, and bring the energy to make
					every mile salty.
				</p>
			</div>
		</div>

		<div class="mt-12 grid gap-4 sm:grid-cols-3">
			{#each pillars as pillar}
				<div class="border border-white/25 bg-[#0A0A0A] p-6 transition-colors hover:border-white">
					<div class="mb-4 flex items-center justify-between">
						<span class="border border-white px-2 py-0.5 font-mono text-xs font-bold">
							{pillar.code}
						</span>
						<span class="font-mono text-[10px] tracking-widest text-white/60 uppercase">
							PILLAR
						</span>
					</div>
					<h3 class="font-display text-2xl font-black tracking-tight uppercase">
						{pillar.title}
					</h3>
					<p class="mt-3 text-sm leading-relaxed text-white/85">
						{pillar.desc}
					</p>
				</div>
			{/each}
		</div>
	</div>
</section>
