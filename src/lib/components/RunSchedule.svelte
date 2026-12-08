<script lang="ts">
	import { runs } from '$lib/data/runs';
	import { siteConfig } from '$lib/data/site';
</script>

<section id="runs" class="border-b border-white/20 px-4 py-16 sm:px-6 md:py-24">
	<div class="mx-auto max-w-6xl">
		<div class="mb-10 flex items-center justify-between border-b border-white/20 pb-4">
			<span class="font-mono text-xs tracking-widest text-white/70 uppercase">02 / RUN SCHEDULE</span>
			<span class="font-mono text-xs tracking-widest text-white/70 uppercase">WEEKLY</span>
		</div>

		<div class="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
			<h2 class="font-display text-4xl leading-none font-black tracking-tight uppercase sm:text-5xl">
				WEEKLY RUN SCHEDULE
			</h2>
			<p class="max-w-md font-mono text-xs leading-relaxed text-white/75">
				Days and meeting points shift every week. Check the cards below or follow our Instagram
				Story for the latest drop.
			</p>
		</div>

		{#if runs.length === 0}
			<div class="border border-dashed border-white/40 p-8 text-center">
				<p class="font-display text-2xl font-black uppercase">SCHEDULE ANNOUNCED ON INSTAGRAM</p>
				<p class="mt-2 font-mono text-xs text-white/75">
					Follow {siteConfig.links.instagramHandle} for this week's meeting point and route.
				</p>
				<a
					href={siteConfig.links.instagram}
					target="_blank"
					rel="noopener noreferrer"
					class="mt-5 inline-block border border-white bg-white px-5 py-2.5 font-mono text-xs font-bold text-[#0A0A0A] uppercase"
				>
					Open Instagram ↗
				</a>
			</div>
		{:else}
			<div class="grid gap-5 md:grid-cols-2">
				{#each runs as run}
					<article
						class="flex flex-col justify-between border p-6 transition-colors {run.isThisWeek
							? 'border-2 border-white bg-white/[0.04]'
							: 'border-white/25 bg-[#0A0A0A] hover:border-white/60'}"
					>
						<div>
							<div class="mb-4 flex items-center justify-between gap-2">
								{#if run.isThisWeek}
									<span class="bg-white px-2.5 py-1 font-mono text-[11px] font-bold tracking-widest text-[#0A0A0A] uppercase">
										THIS WEEK'S RUN
									</span>
								{:else}
									<span class="border border-white/30 px-2.5 py-1 font-mono text-[11px] tracking-widest text-white/70 uppercase">
										REGULAR
									</span>
								{/if}
								<span class="font-mono text-xs font-bold text-white">{run.time}</span>
							</div>

							<h3 class="font-display text-2xl font-black tracking-tight uppercase sm:text-3xl">
								{run.title}
							</h3>

							<dl class="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-white/15 pt-4 font-mono text-xs">
								<div>
									<dt class="text-white/50 uppercase">Day</dt>
									<dd class="mt-0.5 text-white">{run.day}</dd>
								</div>
								<div>
									<dt class="text-white/50 uppercase">Distance</dt>
									<dd class="mt-0.5 text-white">{run.distance}</dd>
								</div>
								<div>
									<dt class="text-white/50 uppercase">Meeting Point</dt>
									<dd class="mt-0.5 text-white">{run.meetingPoint}</dd>
								</div>
								<div>
									<dt class="text-white/50 uppercase">Elevation</dt>
									<dd class="mt-0.5 text-white">{run.elevation}</dd>
								</div>
								<div class="col-span-2">
									<dt class="text-white/50 uppercase">Pace</dt>
									<dd class="mt-0.5 text-white">{run.pace}</dd>
								</div>
							</dl>

							{#if run.notes}
								<p class="mt-4 border-l-2 border-white/40 pl-3 font-mono text-xs text-white/75">
									{run.notes}
								</p>
							{/if}
						</div>

						{#if run.stravaRouteUrl}
							<div class="mt-6 pt-4">
								<a
									href={run.stravaRouteUrl}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex w-full items-center justify-center border border-white py-3 font-mono text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-white hover:text-[#0A0A0A]"
								>
									View Route on Strava ↗
								</a>
							</div>
						{/if}
					</article>
				{/each}
			</div>
		{/if}
	</div>
</section>
