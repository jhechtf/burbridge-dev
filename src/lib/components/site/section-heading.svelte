<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		kicker,
		title,
		aside,
		level = 2
	}: { kicker: string; title: string; aside?: Snippet; level?: 1 | 2 } = $props();
</script>

<div class="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 sm:items-center">
	<div class="flex flex-col gap-[7px]">
		<p class="font-mono text-[10px] tracking-[0.05em] text-site-muted uppercase">{kicker}</p>
		<svelte:element
			this={`h${level}`}
			class="text-3xl leading-[1.3] font-medium tracking-[-0.04em] text-site-fg md:text-[38px]"
		>
			{title}
		</svelte:element>
	</div>
	{@render aside?.()}
</div>
