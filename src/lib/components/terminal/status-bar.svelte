<script lang="ts">
	import { page } from '$app/state';
	import { labelForPath } from '$lib/terminal/fs';
	import { getSession } from '$lib/terminal/session.svelte';

	let { scroll, ontop }: { scroll: number | null; ontop: () => void } = $props();

	const session = getSession();
	const file = $derived(labelForPath(page.url.pathname));
	const position = $derived(
		scroll === null ? 'ALL' : scroll <= 0 ? 'TOP' : scroll >= 100 ? 'BOT' : `${scroll}%`
	);
</script>

<div
	class="flex items-center gap-[18px] bg-term-accent px-[18px] py-[9px] text-[10px] leading-normal text-term-status-fg"
>
	<p class="w-14 shrink-0 font-semibold text-term-on-accent" aria-live="polite">{session.mode}</p>
	<p class="min-w-0 flex-1 truncate whitespace-pre">{`⎇ main  /  personal-website  /  ${file}`}</p>
	<p class="hidden shrink-0 md:block">No trackers. Just good bytes.</p>
	<button
		type="button"
		class="shrink-0 cursor-pointer font-medium whitespace-pre text-term-on-accent"
		onclick={ontop}
		title="Back to top (gg)">{`${position}  ↑ TOP`}</button
	>
</div>
