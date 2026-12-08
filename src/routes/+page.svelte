<script lang="ts">
	import { onMount } from 'svelte';
	import { SvelteSet } from 'svelte/reactivity';
	import Timer from '$components/timer/timer.svelte';
	import Projects from '$components/projects/projects.svelte';
	import Socials from '$components/socials/socials.svelte';
	import Footer from '$components/footer/footer.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const SUBTITLE_SECONDS = 3;
	const subtitles = [
		'Cat Wrangler',
		'Vibe Code Janitor',
		'General Dork',
		'Software Engineer',
		'Nerd Doing Nerd Things'
	];

	const seen = new SvelteSet<string>();
	let timer: ReturnType<typeof setTimeout> | null = null;
	let current = $state('');

	function timeoutFn() {
		let tmp = subtitles[Math.floor(Math.random() * subtitles.length)];
		while (seen.has(tmp) && seen.size !== subtitles.length) {
			tmp = subtitles[Math.floor(Math.random() * subtitles.length)];
		}
		if (seen.size !== subtitles.length) {
			current = tmp;
			seen.add(current);

			timer = setTimeout(timeoutFn, SUBTITLE_SECONDS * 1000);
		}
	}

	onMount(() => {
		timeoutFn();

		return () => timer && clearTimeout(timer);
	});
</script>

<svelte:head>
	<title>Jim Burbridge</title>
</svelte:head>

<div
	class="flex h-dvh flex-col items-center justify-center gap-4 bg-black bg-radial-[at_50%_100%] from-emerald-600 from-0% to-slate-800 to-80%"
>
	<h1 class="font-mono text-5xl font-bold">Jim Burbridge</h1>
	<h2 class="text-2xl font-semibold text-current/70">
		{#key current}<Timer time={SUBTITLE_SECONDS} />{/key}{current}
	</h2>

	<div class="flex gap-3">
		<button class="button-hero-primary rounded-full bg-amber-800 px-4 py-3 text-lg">Fun</button
		><button>Functional</button>
	</div>
</div>

<Projects projects={data.projects} />
<Socials />
<Footer />
