<script lang="ts">
	import type { Snippet } from 'svelte';

	let { label, aside, level = 2 }: { label: string; aside?: Snippet; level?: 1 | 2 } = $props();
</script>

<div class="flex items-center gap-4 text-[11px] leading-normal">
	<svelte:element this={`h${level}`} class="flex-1 font-medium text-term-accent">
		{label}
	</svelte:element>
	{@render aside?.()}
</div>
