<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<kbd
	class="rounded-[3px] border border-term-key-line bg-term-select px-[9px] py-1 font-mono text-[11px] leading-normal font-medium whitespace-nowrap text-term-accent"
	>{@render children()}</kbd
>
