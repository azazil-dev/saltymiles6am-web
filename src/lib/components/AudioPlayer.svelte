<script lang="ts">
	import { tick } from 'svelte';
	import { audioTracks } from '$lib/data/audio';

	const QUEUE_KEY = 'saltymiles6am_audio_queue';
	const POS_KEY = 'saltymiles6am_audio_pos';

	let audioEl = $state<HTMLAudioElement | null>(null);
	let queue = $state<number[]>([]);
	let queuePos = $state(0);
	let currentIndex = $derived(queue[queuePos] ?? 0);
	let isPlaying = $state(false);
	let hasUnlocked = $state(false);

	function shuffleIndices(excludeFirst?: number): number[] {
		const arr = audioTracks.map((_, i) => i);
		for (let i = arr.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[arr[i], arr[j]] = [arr[j], arr[i]];
		}
		if (excludeFirst !== undefined && arr.length > 1 && arr[0] === excludeFirst) {
			const swapIdx = 1 + Math.floor(Math.random() * (arr.length - 1));
			[arr[0], arr[swapIdx]] = [arr[swapIdx], arr[0]];
		}
		return arr;
	}

	function saveState(q: number[], pos: number) {
		try {
			localStorage.setItem(QUEUE_KEY, JSON.stringify(q));
			localStorage.setItem(POS_KEY, String(pos));
		} catch {
			// Ignore storage errors
		}
	}

	function playCurrent() {
		if (!audioEl) return;
		audioEl
			.play()
			.then(() => {
				isPlaying = true;
				hasUnlocked = true;
			})
			.catch(() => {
				isPlaying = false;
			});
	}

	async function nextTrack(autoPlay = true) {
		const lastPlayed = queue[queuePos];
		if (queuePos + 1 < queue.length) {
			queuePos += 1;
		} else {
			queue = shuffleIndices(lastPlayed);
			queuePos = 0;
		}
		saveState(queue, queuePos);

		if (autoPlay && audioEl) {
			audioEl.pause();
			await tick();
			playCurrent();
		}
	}

	function togglePlay(e: MouseEvent) {
		e.stopPropagation();
		if (!audioEl) return;
		if (isPlaying) {
			audioEl.pause();
			isPlaying = false;
		} else {
			playCurrent();
		}
	}

	function handleNextClick(e: MouseEvent) {
		e.stopPropagation();
		nextTrack(true);
	}

	$effect(() => {
		let loadedQueue: number[] | null = null;
		let loadedPos = 0;

		try {
			const rawQueue = localStorage.getItem(QUEUE_KEY);
			const rawPos = localStorage.getItem(POS_KEY);
			if (rawQueue) {
				const parsed = JSON.parse(rawQueue);
				if (
					Array.isArray(parsed) &&
					parsed.length === audioTracks.length &&
					parsed.every((n) => typeof n === 'number' && n >= 0 && n < audioTracks.length)
				) {
					loadedQueue = parsed;
				}
			}
			if (rawPos !== null) {
				const p = Number.parseInt(rawPos, 10);
				if (!Number.isNaN(p) && p >= 0) {
					loadedPos = p;
				}
			}
		} catch {
			// Ignore storage errors
		}

		if (loadedQueue) {
			const lastPlayed = loadedQueue[loadedPos];
			if (loadedPos + 1 < loadedQueue.length) {
				queue = loadedQueue;
				queuePos = loadedPos + 1;
			} else {
				queue = shuffleIndices(lastPlayed);
				queuePos = 0;
			}
		} else {
			queue = shuffleIndices();
			queuePos = 0;
		}
		saveState(queue, queuePos);

		const unlockAndPlay = () => {
			if (hasUnlocked) return;
			playCurrent();
		};

		const events = [
			'pointerdown',
			'pointerup',
			'click',
			'touchend',
			'wheel',
			'scroll',
			'keydown'
		] as const;
		for (const evt of events) {
			window.addEventListener(evt, unlockAndPlay, { passive: true });
		}

		return () => {
			for (const evt of events) {
				window.removeEventListener(evt, unlockAndPlay);
			}
		};
	});
</script>

<audio
	bind:this={audioEl}
	src={audioTracks[currentIndex].src}
	preload="auto"
	playsinline
	onended={() => nextTrack(true)}
	onerror={() => nextTrack(true)}
	onplay={() => (isPlaying = true)}
	onpause={() => (isPlaying = false)}
></audio>

<div
	class="fixed right-4 bottom-4 z-40 flex items-center gap-2 border border-white/40 bg-[#0A0A0A]/90 px-3 py-2 font-mono text-[11px] text-white backdrop-blur-sm"
>
	<button
		type="button"
		onclick={togglePlay}
		aria-label={isPlaying ? 'Pause music' : 'Play music'}
		class="border border-white/40 px-2 py-0.5 uppercase transition-colors hover:border-white hover:bg-white hover:text-[#0A0A0A]"
	>
		{isPlaying ? 'PAUSE' : 'PLAY'}
	</button>

	<span
		class="max-w-[140px] truncate text-white/80 sm:max-w-[200px]"
		title={audioTracks[currentIndex].title}
	>
		{audioTracks[currentIndex].title}
	</span>

	<button
		type="button"
		onclick={handleNextClick}
		aria-label="Next track"
		class="border border-white/40 px-2 py-0.5 uppercase transition-colors hover:border-white hover:bg-white hover:text-[#0A0A0A]"
	>
		NEXT
	</button>
</div>
