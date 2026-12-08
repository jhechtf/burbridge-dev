<script lang="ts">
	import { ABOUT, NOW } from '$lib/content/site';
	import { contactLines } from '$lib/terminal/fs';
	import OutputLine from '$components/terminal/output-line.svelte';
	import SectionHeading from '$components/terminal/section-heading.svelte';
</script>

<section class="flex max-w-[78ch] flex-col gap-5 text-xs leading-[1.7]">
	<p class="text-[11px] text-term-dim">$ cat now.md</p>
	<SectionHeading label="# now" level={1}>
		{#snippet aside()}
			<span class="text-term-muted">A work in progress, as always.</span>
		{/snippet}
	</SectionHeading>
	<ul class="flex flex-col gap-1 border-y border-term-line py-4 text-term-muted">
		{#each NOW as item (item)}
			<li>↳ {item}</li>
		{/each}
	</ul>
	{#each ABOUT.long as paragraph (paragraph)}
		<p>{paragraph}</p>
	{/each}
</section>

<section data-nav-section class="flex flex-col gap-2 text-xs leading-normal">
	<p class="text-[11px] text-term-dim">$ ./contact.sh</p>
	{#each contactLines().slice(2) as line (line.text)}
		<OutputLine {line} navItem />
	{/each}
</section>
