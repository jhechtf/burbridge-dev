<script lang="ts">
	import PostRow from '$components/terminal/post-row.svelte';
	import SectionHeading from '$components/terminal/section-heading.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<section data-nav-section class="flex flex-col gap-[17px]">
	<p class="text-[11px] text-term-dim">$ ls -l writing/</p>
	<SectionHeading label="~/writing" level={1}>
		{#snippet aside()}
			<span class="text-term-muted">total {data.posts.length}</span>
		{/snippet}
	</SectionHeading>
	<div>
		{#each data.posts as post, i (post.slug)}
			<PostRow {post} index={i + 1} long />
		{:else}
			<p class="py-4 text-xs text-term-muted">(empty) the first post is brewing.</p>
		{/each}
	</div>
	<p class="text-[10px] text-term-dim">
		tip: <span class="text-term-accent">cat writing/&lt;name&gt;.md</span> previews a post in the shell.
	</p>
</section>
